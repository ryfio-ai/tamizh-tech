"use client";

import { useState, useRef, FormEvent } from "react";
import { ArrowRight, MessageCircle, Zap, CheckCircle2, Send } from "lucide-react";
import { COMMON_COUNTRY_CODES } from "@/lib/phoneNormalization";
import {
  submitPublicForm,
  generateIdempotencyKey,
  validateDob,
  buildComplianceSummary,
  PRIVACY_POLICY_VERSION,
} from "@/lib/erpApi";
import { trackMarketingEvent } from "@/lib/analytics";
import {
  DataConsentSection,
  GuardianSection,
  GuardianFormState,
} from "@/components/forms/ComplianceFields";

export default function JoinClubPage() {
  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    mobile: "",
    email: "",
    dob: "",
    status: "",
    // School Details
    standard: "",
    schoolName: "",
    schoolLocation: "",
    // College Details
    department: "",
    yearOfStudy: "",
    collegeName: "",
    collegeLocation: "",
    // Professional / Other Details
    organizationName: "",
    role: "",
    address: "",
    purpose: "",
  });

  const [guardian, setGuardian] = useState<GuardianFormState>({
    name: "",
    relation: "",
    mobile: "",
    email: "",
    consentAccepted: false,
  });
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionNo, setSubmissionNo] = useState("");
  const [idempotencyKey, setIdempotencyKey] = useState("");
  const [error, setError] = useState("");
  const submittingRef = useRef(false);

  const dobValidation = formData.dob ? validateDob(formData.dob) : null;
  const age = dobValidation?.isValid ? dobValidation.age : null;
  const isMinor = formData.status === "school" || (age !== null && age < 18);
  const todayIso = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting || isSuccess) return;

    setError("");

    const cleanMobile = formData.mobile.replace(/\D/g, "");
    if (!cleanMobile || cleanMobile.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const dobCheck = validateDob(formData.dob);
    if (!dobCheck.isValid || dobCheck.age === null) {
      setError(dobCheck.error || "Please enter a valid date of birth.");
      return;
    }

    const statusLower = (formData.status || "").toLowerCase();
    const institution =
      statusLower === "school"
        ? formData.schoolName.trim()
        : statusLower === "college"
          ? formData.collegeName.trim()
          : formData.organizationName.trim();

    if (!institution || institution.length < 2) {
      setError("Please enter your school, college, or organization / institution name.");
      return;
    }

    const applicantIsMinor = statusLower === "school" || dobCheck.age < 18;
    let guardianPayload:
      | {
          name: string;
          relation: string;
          mobile: string;
          email: string;
          consentAccepted: true;
          acceptedAt: string;
        }
      | undefined;

    if (applicantIsMinor) {
      const cleanGuardianMobile = guardian.mobile.replace(/\D/g, "");
      if (!guardian.name.trim() || guardian.name.trim().length < 2) {
        setError("Parent / guardian name is required for school students and applicants under 18.");
        return;
      }
      if (!guardian.relation.trim() || guardian.relation.trim().length < 2) {
        setError("Parent / guardian relationship is required.");
        return;
      }
      if (!cleanGuardianMobile || cleanGuardianMobile.length !== 10) {
        setError("Please enter a valid 10-digit parent / guardian mobile number.");
        return;
      }
      if (!guardian.email.trim() || !guardian.email.includes("@")) {
        setError("Please enter a valid parent / guardian email address.");
        return;
      }
      if (!guardian.consentAccepted) {
        setError("Parent / guardian consent is required for school students and applicants under 18.");
        return;
      }
      guardianPayload = {
        name: guardian.name.trim(),
        relation: guardian.relation.trim(),
        mobile: `+91 ${cleanGuardianMobile}`,
        email: guardian.email.trim(),
        consentAccepted: true,
        acceptedAt: new Date().toISOString(),
      };
    }

    if (!consentAccepted) {
      setError("Please accept the Privacy Policy consent checkbox before submitting.");
      return;
    }

    const key = idempotencyKey || generateIdempotencyKey();
    if (!idempotencyKey) setIdempotencyKey(key);

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const department =
        statusLower === "college"
          ? formData.department
          : formData.role || undefined;

      const year =
        statusLower === "school"
          ? formData.standard
          : statusLower === "college"
            ? formData.yearOfStudy
            : undefined;

      const city =
        statusLower === "school"
          ? formData.schoolLocation
          : statusLower === "college"
            ? formData.collegeLocation
            : formData.address;

      const acceptedAt = new Date().toISOString();
      const complianceSummary = buildComplianceSummary({
        dob: formData.dob,
        isMinor: applicantIsMinor,
        consentVersion: PRIVACY_POLICY_VERSION,
        marketingOptIn,
        language: "en+ta",
        guardian: guardianPayload || null,
      });

      const baseMessage = `Applicant Status: ${formData.status || "Not specified"} | Purpose / Notes: ${formData.purpose || "General membership application"}`;

      const result = await submitPublicForm({
        type: "CLUB_REGISTRATION",
        idempotencyKey: key,
        payload: {
          name: formData.name.trim(),
          mobile: `${formData.countryCode} ${cleanMobile}`,
          email: formData.email.trim(),
          institution,
          department: department || undefined,
          year: year || undefined,
          city: city || undefined,
          interests: formData.purpose ? [formData.purpose] : undefined,
          message: `${baseMessage} | ${complianceSummary}`,
          dob: formData.dob,
          isMinor: applicantIsMinor,
          consent: {
            accepted: true,
            version: PRIVACY_POLICY_VERSION,
            acceptedAt,
            marketingOptIn,
            language: "en+ta",
          },
          guardian: guardianPayload,
        },
      });

      setSubmissionNo(result.submissionNo);
      setIsSuccess(true);
      setIdempotencyKey("");
      trackMarketingEvent("club_join", {
        applicantStatus: formData.status || "not_specified",
        submissionNo: result.submissionNo,
      });
    } catch (err: any) {
      if (err.code === "IDEMPOTENCY_KEY_REUSE") {
        setIdempotencyKey("");
      }
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full bg-white pt-32 pb-24 selection:bg-[#FF6B00] selection:text-white text-[#111111] min-h-screen">
      
      {/* Hero Header */}
      <section className="relative py-12 md:py-16 text-center z-10 text-left">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FF6B00]/30 bg-[#FFF2E6] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-[#FF6B00] uppercase">Member Application</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-[#111111] mb-6 leading-tight uppercase tracking-tighter">
            Join the <br /> <span className="text-[#FF6B00]">Robotics Club</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-500 max-w-2xl font-bold uppercase tracking-tight">
            Apply for Tamil Robotics Club (TRC) membership. Connect with builders, participate in national competitions, and access our engineering resources.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="relative pb-24 z-10 container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 md:p-12 shadow-xl">
            
            {isSuccess ? (
              <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-[#FFF2E6] rounded-full flex items-center justify-center mx-auto mb-6 border border-[#FF6B00]/20">
                  <CheckCircle2 className="w-10 h-10 text-[#FF6B00] animate-pulse" />
                </div>
                <h3 className="text-3xl font-black text-[#111111] mb-2 uppercase tracking-tighter">Application Submitted!</h3>
                {submissionNo && (
                  <div className="inline-block bg-[#FFF2E6] border border-[#FF6B00]/30 rounded-xl px-4 py-2 mb-4">
                    <span className="text-xs text-gray-500 font-bold uppercase tracking-widest block">Reference ID</span>
                    <span className="text-base font-black text-[#FF6B00] font-mono tracking-wider">{submissionNo}</span>
                  </div>
                )}
                <p className="text-gray-500 text-sm font-bold uppercase tracking-tight mb-4 max-w-md mx-auto leading-relaxed">
                  Thank you for applying to the Tamil Robotics Club (TRC), <span className="text-[#FF6B00] font-bold">{formData.name}</span>! We've received your application and will contact you at <span className="text-[#111111]">{formData.email}</span>.
                </p>
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setSubmissionNo("");
                    setError("");
                    setIdempotencyKey(generateIdempotencyKey());
                    setConsentAccepted(false);
                    setMarketingOptIn(false);
                    setGuardian({
                      name: "",
                      relation: "",
                      mobile: "",
                      email: "",
                      consentAccepted: false,
                    });
                    setFormData({
                      name: "",
                      countryCode: "+91",
                      mobile: "",
                      email: "",
                      dob: "",
                      status: "",
                      standard: "",
                      schoolName: "",
                      schoolLocation: "",
                      department: "",
                      yearOfStudy: "",
                      collegeName: "",
                      collegeLocation: "",
                      organizationName: "",
                      role: "",
                      address: "",
                      purpose: "",
                    });
                  }}
                  className="mt-6 text-xs font-black uppercase text-[#FF6B00] hover:text-[#111111] transition-colors underline underline-offset-4 tracking-widest"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
                <h2 className="text-2xl font-black uppercase text-[#111111] tracking-tighter border-b border-[#E5E5E5] pb-4">TRC Application Form</h2>

                {error && (
                  <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-md flex items-center gap-3 text-red-700 text-xs font-bold uppercase tracking-widest">
                    <Zap className="w-4 h-4 shrink-0" /> {error}
                  </div>
                )}

                {/* Name & Mobile */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name *</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="e.g. Tamizharasan K"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="mobile" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Mobile Number (10 digits) *</label>
                    <div className="flex gap-2">
                      <select
                        name="countryCode"
                        value={formData.countryCode}
                        onChange={handleChange}
                        className="w-[95px] bg-white border border-slate-300 rounded-xl px-2 py-3 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#FF6A00]"
                        aria-label="Country Code"
                      >
                        {COMMON_COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>
                      <input 
                        type="tel" 
                        id="mobile" 
                        name="mobile" 
                        required
                        maxLength={10}
                        value={formData.mobile}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                          setFormData({ ...formData, mobile: val });
                        }}
                        className="form-input flex-1 font-mono tracking-wide"
                        placeholder="9876543210"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400">
                      Enter 10-digit national number
                    </span>
                  </div>
                </div>

                {/* Email & Date of Birth */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address *</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="name@email.com"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="dob" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Date of Birth *</label>
                    <input
                      type="date"
                      id="dob"
                      name="dob"
                      required
                      max={todayIso}
                      value={formData.dob}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                </div>

                {/* Status Dropdown */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="status" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Current Status *</label>
                  <select 
                    id="status" 
                    name="status" 
                    required
                    value={formData.status}
                    onChange={handleChange}
                    className="form-input cursor-pointer"
                  >
                    <option value="" disabled className="text-gray-400">Select your status</option>
                    <option value="school">School Student</option>
                    <option value="college">College Student</option>
                    <option value="professional">Working Professional</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Conditional Fields: School */}
                {formData.status === "school" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-top-4 duration-300">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="standard" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Current Standard *</label>
                      <input type="text" id="standard" name="standard" required value={formData.standard} onChange={handleChange} className="form-input" placeholder="e.g. 10th Standard" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="schoolName" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">School Name *</label>
                      <input type="text" id="schoolName" name="schoolName" required value={formData.schoolName} onChange={handleChange} className="form-input" placeholder="e.g. KV School" />
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label htmlFor="schoolLocation" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">School Location *</label>
                      <input type="text" id="schoolLocation" name="schoolLocation" required value={formData.schoolLocation} onChange={handleChange} className="form-input" placeholder="e.g. RS Puram, Coimbatore" />
                    </div>
                  </div>
                )}

                {/* Conditional Fields: College */}
                {formData.status === "college" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-top-4 duration-300">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="department" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Department *</label>
                      <input type="text" id="department" name="department" required value={formData.department} onChange={handleChange} className="form-input" placeholder="e.g. B.E. Robotics / ECE" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="yearOfStudy" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Year of Study *</label>
                      <input type="text" id="yearOfStudy" name="yearOfStudy" required value={formData.yearOfStudy} onChange={handleChange} className="form-input" placeholder="e.g. 2nd Year" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="collegeName" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">College Name *</label>
                      <input type="text" id="collegeName" name="collegeName" required value={formData.collegeName} onChange={handleChange} className="form-input" placeholder="e.g. PSG Tech" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="collegeLocation" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">College Location *</label>
                      <input type="text" id="collegeLocation" name="collegeLocation" required value={formData.collegeLocation} onChange={handleChange} className="form-input" placeholder="e.g. Coimbatore" />
                    </div>
                  </div>
                )}

                {/* Conditional Fields: Working Professional or Other */}
                {(formData.status === "professional" || formData.status === "other") && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-top-4 duration-300">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="organizationName" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        Organization / Institution *
                      </label>
                      <input
                        type="text"
                        id="organizationName"
                        name="organizationName"
                        required
                        value={formData.organizationName}
                        onChange={handleChange}
                        className="form-input"
                        placeholder={
                          formData.status === "professional"
                            ? "e.g. TCS / LMW"
                            : "e.g. Independent Maker / Institution"
                        }
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="role" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        {formData.status === "professional" ? "Current Role *" : "Current Role / Focus (Optional)"}
                      </label>
                      <input
                        type="text"
                        id="role"
                        name="role"
                        required={formData.status === "professional"}
                        value={formData.role}
                        onChange={handleChange}
                        className="form-input"
                        placeholder={formData.status === "professional" ? "e.g. Design Engineer" : "e.g. Hobbyist / Researcher"}
                      />
                    </div>
                  </div>
                )}

                {/* Parent / Guardian Section (School Student OR age < 18) */}
                <GuardianSection
                  visible={isMinor}
                  noteText="We will contact the parent/guardian to confirm membership."
                  consentLabelEn="I am the parent/guardian and I consent to my child joining the Tamizh Robotics Club and to the storage of these details."
                  consentLabelTa="நான் பெற்றோர் / பாதுகாவலர் ஆவேன்; எனது குழந்தை தமிழ் ரோபாட்டிக்ஸ் கிளப்பில் சேர்வதற்கும், இந்த விவரங்களைச் சேமிப்பதற்கும் நான் சம்மதிக்கிறேன்."
                  guardian={guardian}
                  onChange={setGuardian}
                  inputClassName="form-input"
                  labelClassName="text-[10px] font-black text-gray-500 uppercase tracking-widest"
                />

                {/* Address */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="address" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Address *</label>
                  <textarea 
                    id="address" 
                    name="address" 
                    required
                    rows={3}
                    value={formData.address}
                    onChange={handleChange}
                    className="form-input resize-none"
                    placeholder="Enter your complete address with city and pincode"
                  />
                </div>

                {/* Purpose */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="purpose" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Purpose of Joining the Club *</label>
                  <textarea 
                    id="purpose" 
                    name="purpose" 
                    required
                    rows={4}
                    value={formData.purpose}
                    onChange={handleChange}
                    className="form-input resize-none"
                    placeholder="Why do you want to join? (e.g. To build combat bots, learn IoT, compete in college fests...)"
                  />
                </div>

                {/* Data Consent & Marketing Opt-In */}
                <DataConsentSection
                  idPrefix="club"
                  consentAccepted={consentAccepted}
                  marketingOptIn={marketingOptIn}
                  onConsentChange={setConsentAccepted}
                  onMarketingChange={setMarketingOptIn}
                />

                {/* Submit Button */}
                <div className="pt-6 flex flex-col sm:flex-row gap-6 items-center justify-between border-t border-slate-200 mt-2">
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                    By submitting, you agree to TRC community guidelines.
                  </p>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FF6A00] hover:bg-[#E05300] text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-orange-500/25 transition-all duration-200 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Application"} <Send className="w-4 h-4 ml-1" />
                  </button>
                </div>
                
              </form>
            )}
          </div>

          {/* Alternative Contact */}
          <div className="mt-12 text-center text-gray-500">
            <p className="mb-4">Need help filling out the form or have questions?</p>
            <a href="https://wa.me/918148045030?text=Hello%20Tamizh%20Tech!%20I%20have%20a%20question%20about%20joining%20the%20club." target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#FF6B00] hover:text-[#111111] transition-colors font-black uppercase text-xs tracking-wider pb-1 border-b border-[#FF6B00]/30 hover:border-[#FF6B00]">
              <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
