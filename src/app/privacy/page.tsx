import type { Metadata } from "next";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import { PRIVACY_POLICY_VERSION } from "@/lib/erpApi";

export const metadata: Metadata = {
  title: "Privacy Policy | Tamizh Tech",
  description: "How TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) handles and protects your data.",
  alternates: { canonical: "https://www.tamizhtech.in/privacy" },
  openGraph: {
    title: "Privacy Policy | Tamizh Tech",
    description: "Data protection and privacy policy of TAMIZH TECH PRIVATE LIMITED.",
    url: "https://www.tamizhtech.in/privacy",
    siteName: "TAMIZH TECH PRIVATE LIMITED",
    type: "website",
  },
  twitter: { card: "summary", title: "Privacy Policy | Tamizh Tech" },
};

export default function PrivacyPage() {
  return (
    <div className="bg-background pt-32 pb-24 selection:bg-accent selection:text-white min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-16 border-l-4 border-accent pl-10 py-4">
          <p className="text-[10px] font-black text-accent uppercase tracking-[0.6em] mb-6 font-sans">Legal & Compliance</p>
          <h1 className="text-4xl md:text-5xl font-black text-text-primary tracking-tighter leading-[0.95] uppercase">
            Privacy Policy
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-text-secondary leading-relaxed font-bold uppercase tracking-widest mt-6">
            <span>Last Updated: December 11, 2026</span>
            <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono">
              Policy Version: {PRIVACY_POLICY_VERSION}
            </span>
          </div>
        </div>

        <div className="prose prose-sm md:prose-base max-w-none text-text-secondary font-medium">
          <p className="mb-6">
            TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting the privacy and security of our enterprise clients and website visitors. This Privacy Policy outlines how we collect, use, and safeguard your information.
          </p>

          <h3 className="text-xl font-black text-text-primary uppercase tracking-tighter mt-12 mb-4">1. Information We Collect</h3>
          <div className="mb-6">
            <p>We collect information that you provide directly to us, including:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Contact information (name, email, phone number, company name).</li>
              <li>Technical specifications or RFPs submitted through our proposal forms.</li>
              <li>Operational data uploaded to our SaaS platforms (processed securely under strict NDA).</li>
            </ul>
          </div>

          <h3 className="text-xl font-black text-text-primary uppercase tracking-tighter mt-12 mb-4">2. How We Use Your Information</h3>
          <p className="mb-6">
            Your data is used to provide engineering consultations, deliver software services, process club memberships, and communicate critical technical updates. We do not sell your personal or corporate data to third parties.
          </p>

          <h3 className="text-xl font-black text-text-primary uppercase tracking-tighter mt-12 mb-4">3. Data Security</h3>
          <p className="mb-6">
            We implement enterprise-grade security measures to protect your data. All communication with our servers is encrypted via SSL, and access to client operational data is strictly role-based.
          </p>

          {/* REVIEW: Careers & Robotics Club data privacy notice — please review before go-live (informational notice, not legal advice) */}
          <h3 className="text-xl font-black text-text-primary uppercase tracking-tighter mt-12 mb-4">
            4. Careers &amp; Tamizh Robotics Club Data
          </h3>
          <div className="space-y-4 mb-6">
            <p>
              When you apply for a career or internship role (<code>/careers</code>) or submit a membership request for the Tamizh Robotics Club (<code>/robotics-club/join</code>), we collect only the information needed to review and administer your application:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>What we collect:</strong> Full name, mobile/WhatsApp number, email address, city/address, school/college/organization details, department/year or role, Date of Birth (DOB), resume/CV file (stored securely in private cloud storage) or optional resume link, project/purpose notes, and your consent and communication preferences.
              </li>
              <li>
                <strong>Minors &amp; Parent/Guardian Consent:</strong> Applicants who are school students (for club membership) or under 18 years of age require a parent or legal guardian&apos;s name, relationship, mobile number, email address, and explicit guardian consent. We contact the parent or guardian to confirm membership or application participation.
              </li>
              <li>
                <strong>Why we collect it:</strong> To evaluate career/internship applications, process and verify Tamizh Robotics Club memberships, communicate application updates, and—only if you separately opt in—send updates about courses, events, and competitions.
              </li>
              <li>
                <strong>Who sees it:</strong> Access is restricted to authorized Tamizh Tech Private Limited administrators and engineering/club coordinators only. We do not sell, rent, or share applicant or student details with third-party marketers.
              </li>
              <li>
                <strong>How long we keep it:</strong> Career and club application records (including uploaded resumes) are retained only as long as necessary for recruitment evaluation, active club membership administration, and reasonable audit/record-keeping—typically up to 24 months for inactive applications, unless earlier deletion is requested.
              </li>
              <li>
                <strong>Withdrawing consent &amp; deletion requests:</strong> You (or a parent/guardian for a minor) may withdraw consent, opt out of updates, or request deletion of your application data and resume at any time by emailing{" "}
                <a href="mailto:tamizhtechpvtltd@gmail.com" className="text-accent font-bold underline">
                  tamizhtechpvtltd@gmail.com
                </a>{" "}
                with your submission reference number or registered email/mobile.
              </li>
            </ul>
            <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4">
              This policy summary describes our current data handling practices for transparency and is provided for informational purposes only; it does not constitute formal legal advice.
            </p>
          </div>

          <div className="mt-20 p-8 border border-border bg-white text-center rounded-2xl">
            <p className="text-xs font-black uppercase tracking-widest mb-4">Need clarification?</p>
            <Link href="/contact" className="text-accent hover:text-accent-hover inline-flex items-center gap-2 text-sm font-bold transition-colors">
              Contact our Privacy Officer <MoveRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
