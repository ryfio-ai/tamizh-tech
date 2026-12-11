"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Users } from "lucide-react";

export interface GuardianFormState {
  name: string;
  relation: string;
  mobile: string;
  email: string;
  consentAccepted: boolean;
}

interface GuardianSectionProps {
  visible: boolean;
  noteText: string;
  consentLabelEn: string;
  consentLabelTa: string;
  guardian: GuardianFormState;
  onChange: (updated: GuardianFormState) => void;
  inputClassName: string;
  labelClassName: string;
}

export function GuardianSection({
  visible,
  noteText,
  consentLabelEn,
  consentLabelTa,
  guardian,
  onChange,
  inputClassName,
  labelClassName,
}: GuardianSectionProps) {
  if (!visible) return null;

  return (
    <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/60 p-5 sm:p-6 space-y-5">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center shrink-0">
          <Users className="w-4 h-4 text-amber-800" />
        </div>
        <div>
          <h4 className="text-sm font-black uppercase tracking-wide text-[#002B66]">
            Parent / Guardian Details (Required)
          </h4>
          <p className="text-xs font-semibold text-amber-900 mt-1">{noteText}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="guardian-name" className={labelClassName}>
            Parent / Guardian Name *
          </label>
          <input
            id="guardian-name"
            name="guardianName"
            type="text"
            required
            placeholder="e.g. Ramesh K"
            value={guardian.name}
            onChange={(e) => onChange({ ...guardian, name: e.target.value })}
            className={inputClassName}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="guardian-relation" className={labelClassName}>
            Relationship *
          </label>
          <input
            id="guardian-relation"
            name="guardianRelation"
            type="text"
            required
            placeholder="e.g. Father / Mother / Legal Guardian"
            value={guardian.relation}
            onChange={(e) => onChange({ ...guardian, relation: e.target.value })}
            className={inputClassName}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="guardian-mobile" className={labelClassName}>
            Guardian Mobile (10 digits) *
          </label>
          <input
            id="guardian-mobile"
            name="guardianMobile"
            type="tel"
            required
            maxLength={10}
            placeholder="9876543210"
            value={guardian.mobile}
            onChange={(e) =>
              onChange({
                ...guardian,
                mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
              })
            }
            className={`${inputClassName} font-mono tracking-wide`}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="guardian-email" className={labelClassName}>
            Guardian Email *
          </label>
          <input
            id="guardian-email"
            name="guardianEmail"
            type="email"
            required
            placeholder="parent@example.com"
            value={guardian.email}
            onChange={(e) => onChange({ ...guardian, email: e.target.value })}
            className={inputClassName}
          />
        </div>
      </div>

      {/* REVIEW: Tamil translation for guardian consent — please verify before go-live */}
      <label
        htmlFor="guardian-consent"
        className="flex items-start gap-3 p-4 rounded-xl bg-white border border-amber-300 cursor-pointer"
      >
        <input
          id="guardian-consent"
          name="guardianConsent"
          type="checkbox"
          checked={guardian.consentAccepted}
          onChange={(e) => onChange({ ...guardian, consentAccepted: e.target.checked })}
          className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#FF6A00] shrink-0 cursor-pointer"
        />
        <span className="text-xs leading-relaxed text-slate-800 space-y-1.5 block">
          <span className="block font-semibold">
            {consentLabelEn} <span className="text-red-600">*</span>
          </span>
          <span lang="ta" className="font-tamil block text-[12px] text-slate-600 leading-relaxed">
            {consentLabelTa}
          </span>
        </span>
      </label>
    </div>
  );
}

interface DataConsentSectionProps {
  idPrefix: string;
  consentAccepted: boolean;
  marketingOptIn: boolean;
  onConsentChange: (checked: boolean) => void;
  onMarketingChange: (checked: boolean) => void;
}

export function DataConsentSection({
  idPrefix,
  consentAccepted,
  marketingOptIn,
  onConsentChange,
  onMarketingChange,
}: DataConsentSectionProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 space-y-4">
      <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-[#002B66]">
        <ShieldCheck className="w-4 h-4 text-[#FF6A00] shrink-0" />
        <span>Data Consent &amp; Preferences / தரவு ஒப்புதல்</span>
      </div>

      {/* Required Privacy Consent — unticked by default */}
      {/* REVIEW: Tamil translation for required data consent — please verify before go-live */}
      <label
        htmlFor={`${idPrefix}-consent-required`}
        className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#FF6A00]/60 transition-colors cursor-pointer"
      >
        <input
          id={`${idPrefix}-consent-required`}
          name="consentAccepted"
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => onConsentChange(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#FF6A00] shrink-0 cursor-pointer"
        />
        <span className="text-xs leading-relaxed text-slate-800 space-y-1.5 block">
          <span className="block font-semibold">
            I agree that Tamizh Tech Robotics Company may store and use the details I have shared to
            process my application/membership and contact me about it, as described in the{" "}
            <Link
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF6A00] underline font-bold hover:text-[#E05300]"
            >
              Privacy Policy
            </Link>
            . <span className="text-red-600">*</span>
          </span>
          <span lang="ta" className="font-tamil block text-[12px] text-slate-600 leading-relaxed">
            எனது விண்ணப்பம் / உறுப்பினர் சேர்க்கையைச் செயல்படுத்தவும், அது தொடர்பாக என்னைத் தொடர்பு
            கொள்ளவும்,{" "}
            <Link
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF6A00] underline font-bold hover:text-[#E05300]"
            >
              தனியுரிமைக் கொள்கையில் (Privacy Policy)
            </Link>{" "}
            விவரிக்கப்பட்டுள்ளபடி நான் பகிர்ந்த விவரங்களைத் தமிழ் டெக் ரோபாட்டிக்ஸ் நிறுவனம்
            (Tamizh Tech Robotics Company) சேமித்துப் பயன்படுத்த நான் ஒப்புக்கொள்கிறேன்.
          </span>
        </span>
      </label>

      {/* Optional Marketing Opt-In — unticked by default */}
      {/* REVIEW: Tamil translation for optional marketing opt-in — please verify before go-live */}
      <label
        htmlFor={`${idPrefix}-marketing-optin`}
        className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer"
      >
        <input
          id={`${idPrefix}-marketing-optin`}
          name="marketingOptIn"
          type="checkbox"
          checked={marketingOptIn}
          onChange={(e) => onMarketingChange(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#FF6A00] shrink-0 cursor-pointer"
        />
        <span className="text-xs leading-relaxed text-slate-700 space-y-1 block">
          <span className="block font-medium">
            Send me updates about courses, events and competitions.{" "}
            <span className="text-slate-400 font-normal">(Optional)</span>
          </span>
          <span lang="ta" className="font-tamil block text-[12px] text-slate-500 leading-relaxed">
            பயிற்சி வகுப்புகள், நிகழ்வுகள் மற்றும் போட்டிகள் குறித்த தகவல்களை எனக்கு அனுப்பவும்.{" "}
            (விருப்பத்தேர்வு)
          </span>
        </span>
      </label>
    </div>
  );
}
