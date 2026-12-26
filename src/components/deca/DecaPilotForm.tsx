"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Loader2, ShieldCheck, ArrowRight } from "lucide-react";
import { DECA_INTEREST_CATEGORIES } from "@/data/deca";
import { getStoredUtmParams, trackMarketingEvent, trackMarketingEventOnce } from "@/lib/analytics";
import { generateIdempotencyKey } from "@/lib/erpApi";

interface DecaPilotFormState {
  fullName: string;
  organization: string;
  phone: string;
  email: string;
  districtAndState: string;
  farmLocation: string;
  broilerCapacity: string;
  shedCount: string;
  litterMethod: string;
  primaryChallenge: string;
  interestType: string;
  privacyConsent: boolean;
  website_hp: string; // honeypot
}

const INITIAL_STATE: DecaPilotFormState = {
  fullName: "",
  organization: "",
  phone: "",
  email: "",
  districtAndState: "",
  farmLocation: "",
  broilerCapacity: "",
  shedCount: "",
  litterMethod: "",
  primaryChallenge: "",
  interestType: DECA_INTEREST_CATEGORIES[0],
  privacyConsent: false,
  website_hp: "",
};

export function DecaPilotForm() {
  const [form, setForm] = useState<DecaPilotFormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submissionNo, setSubmissionNo] = useState("");
  const idempotencyKeyRef = useRef<string>("");

  const handleFormFocus = () => {
    trackMarketingEventOnce("deca_pilot_form_start", "deca_page", {
      form_id: "deca_pilot_enquiry",
    });
  };

  const handleChange = (
    field: keyof DecaPilotFormState,
    value: string | boolean
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) nextErrors.fullName = "Please enter your full name.";
    if (form.organization.trim().length < 2) {
      nextErrors.organization = "Please enter your farm or company name.";
    }
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.phone = "Please enter a valid 10–15 digit phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.districtAndState.trim().length < 2) {
      nextErrors.districtAndState = "Please enter your district and state.";
    }
    if (form.farmLocation.trim().length < 2) {
      nextErrors.farmLocation = "Please enter your farm location or town.";
    }
    if (!form.privacyConsent) {
      nextErrors.privacyConsent = "Please confirm data privacy consent to continue.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setErrorMessage("Please review the highlighted fields before submitting.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    setFieldErrors({});

    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = generateIdempotencyKey();
    }

    try {
      const utm = getStoredUtmParams();
      const landingPage =
        typeof window !== "undefined"
          ? window.location.pathname
          : "/research-and-development/deca";

      const res = await fetch("/api/deca-pilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          organization: form.organization.trim(),
          phone: form.phone.trim(),
          email: form.email.trim().toLowerCase(),
          districtAndState: form.districtAndState.trim(),
          farmLocation: form.farmLocation.trim(),
          broilerCapacity: form.broilerCapacity.trim(),
          shedCount: form.shedCount.trim(),
          litterMethod: form.litterMethod.trim(),
          primaryChallenge: form.primaryChallenge.trim(),
          interestType: form.interestType,
          privacyConsent: form.privacyConsent,
          website_hp: form.website_hp,
          idempotencyKey: idempotencyKeyRef.current,
          landingPage,
          leadSource: "WEBSITE_DECA_PAGE",
          utm,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        if (data?.code === "IDEMPOTENCY_KEY_REUSE") {
          idempotencyKeyRef.current = "";
        }
        if (data?.details && typeof data.details === "object") {
          setFieldErrors(data.details);
        }
        setErrorMessage(
          data?.error ||
            "We could not submit your enquiry right now. Please try again shortly."
        );
        setStatus("error");
        return;
      }

      setSubmissionNo(data.submissionNo || "REGISTERED");
      setStatus("success");
      idempotencyKeyRef.current = "";

      // Record conversion event strictly after server confirmation (no PII)
      trackMarketingEvent("deca_pilot_form_submit", {
        interest_type: form.interestType,
        classification: "DECA_PILOT",
        lead_ref: data.submissionNo || "REGISTERED",
      });

      if (
        form.interestType === "Research collaboration" ||
        form.interestType === "Technology integration"
      ) {
        trackMarketingEvent("deca_partner_enquiry", {
          interest_type: form.interestType,
          classification: "DECA_PILOT",
        });
      }
    } catch {
      setErrorMessage(
        "Unable to reach our server right now. Please check your connection and try again."
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white border border-emerald-200 rounded-2xl p-8 sm:p-10 text-center shadow-sm">
        <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-2xl font-black text-[#002B66] font-heading mb-2">
          Pilot Interest Registered
        </h3>
        <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed mb-5">
          Thank you for your interest in DECA. Our engineering team will review your submission and follow up as development and field-trial planning progresses. Submitting an enquiry does not guarantee automatic acceptance into pilot trials.
        </p>
        <div className="inline-block bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 mb-6">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block">
            Reference Number (DECA_PILOT)
          </span>
          <span className="text-base font-mono font-black text-[#002B66]">
            {submissionNo}
          </span>
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_STATE);
              setStatus("idle");
              setSubmissionNo("");
            }}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-slate-300 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleFormFocus}
      noValidate
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm space-y-6"
    >
      {/* Hidden honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="deca-website-hp">Website</label>
        <input
          id="deca-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website_hp}
          onChange={(e) => handleChange("website_hp", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="deca-full-name" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            Full Name <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="deca-full-name"
            type="text"
            required
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            className="form-input"
          />
          {fieldErrors.fullName && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="deca-org" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            Farm or Company Name <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="deca-org"
            type="text"
            required
            placeholder="e.g. Sri Murugan Poultry Farm"
            value={form.organization}
            onChange={(e) => handleChange("organization", e.target.value)}
            className="form-input"
          />
          {fieldErrors.organization && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.organization}</p>
          )}
        </div>

        <div>
          <label htmlFor="deca-phone" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            Phone Number <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="deca-phone"
            type="tel"
            required
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className="form-input"
          />
          {fieldErrors.phone && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="deca-email" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            Email Address <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="deca-email"
            type="email"
            required
            placeholder="name@company.com"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className="form-input"
          />
          {fieldErrors.email && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="deca-district-state" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            District and State <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="deca-district-state"
            type="text"
            required
            placeholder="e.g. Tiruppur, Tamil Nadu"
            value={form.districtAndState}
            onChange={(e) => handleChange("districtAndState", e.target.value)}
            className="form-input"
          />
          {fieldErrors.districtAndState && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.districtAndState}</p>
          )}
        </div>

        <div>
          <label htmlFor="deca-farm-location" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            Farm Location / Town <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="deca-farm-location"
            type="text"
            required
            placeholder="e.g. Palladam"
            value={form.farmLocation}
            onChange={(e) => handleChange("farmLocation", e.target.value)}
            className="form-input"
          />
          {fieldErrors.farmLocation && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.farmLocation}</p>
          )}
        </div>

        <div>
          <label htmlFor="deca-capacity" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            Approximate Broiler Capacity
          </label>
          <input
            id="deca-capacity"
            type="text"
            placeholder="e.g. 15,000 birds per batch"
            value={form.broilerCapacity}
            onChange={(e) => handleChange("broilerCapacity", e.target.value)}
            className="form-input"
          />
        </div>

        <div>
          <label htmlFor="deca-sheds" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            Number of Poultry Sheds
          </label>
          <input
            id="deca-sheds"
            type="text"
            placeholder="e.g. 3 sheds"
            value={form.shedCount}
            onChange={(e) => handleChange("shedCount", e.target.value)}
            className="form-input"
          />
        </div>

        <div>
          <label htmlFor="deca-litter-method" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            Current Litter Management Method
          </label>
          <input
            id="deca-litter-method"
            type="text"
            placeholder="e.g. Manual raking, tractor tiller"
            value={form.litterMethod}
            onChange={(e) => handleChange("litterMethod", e.target.value)}
            className="form-input"
          />
        </div>

        <div>
          <label htmlFor="deca-interest" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            Type of Interest <span className="text-[#FF6B00]">*</span>
          </label>
          <select
            id="deca-interest"
            value={form.interestType}
            onChange={(e) => handleChange("interestType", e.target.value)}
            className="form-input"
          >
            {DECA_INTEREST_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {fieldErrors.interestType && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.interestType}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="deca-challenge" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
          Primary Operational Challenge
        </label>
        <textarea
          id="deca-challenge"
          rows={4}
          placeholder="Tell us about your shed layout, litter management challenges, environmental monitoring needs, or partnership goals."
          value={form.primaryChallenge}
          onChange={(e) => handleChange("primaryChallenge", e.target.value)}
          className="form-input resize-y"
        />
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.privacyConsent}
            onChange={(e) => handleChange("privacyConsent", e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-[#FF6B00] focus:ring-[#FF6B00]"
          />
          <span className="text-xs text-slate-600 leading-relaxed">
            I consent to TAMIZH TECH PRIVATE LIMITED collecting and processing the information provided above to evaluate my DECA pilot, partnership, or research enquiry in accordance with the{" "}
            <Link href="/privacy" className="text-[#002B66] font-semibold underline hover:text-[#FF6B00]">
              Privacy Policy
            </Link>
            . I understand that submitting this form registers interest only and does not guarantee selection for pilot trials.
          </span>
        </label>
        {fieldErrors.privacyConsent && (
          <p className="text-xs text-red-600">{fieldErrors.privacyConsent}</p>
        )}
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="w-4 h-4 text-[#002B66] shrink-0" />
          <span>No payment or purchase commitment required</span>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#E05E00] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Register Pilot Interest</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
