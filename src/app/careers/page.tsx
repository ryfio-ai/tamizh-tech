"use client";

import React, { useState, useEffect } from "react";
import {
  Globe,
  Brain,
  Layers,
  Zap,
  Mail,
  Settings,
  Users,
  MapPin,
  Clock,
  GraduationCap,
  Briefcase,
  Award,
  CheckCircle2,
  ArrowRight,
  Cpu,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import CareerApplicationForm from "@/components/forms/CareerApplicationForm";
import { CareerJob, getOpenCareers, getCareerRoleLabel } from "@/data/careers";

export default function CareersPage() {
  const openJobs = getOpenCareers();
  const [selectedRole, setSelectedRole] = useState<string>(
    openJobs[0] ? getCareerRoleLabel(openJobs[0]) : "PCB Design Development Intern (6-Month Unpaid)"
  );
  const [activeJob, setActiveJob] = useState<CareerJob | null>(null);

  useEffect(() => {
    if (!activeJob) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveJob(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeJob]);

  const handleApplyClick = (roleName: string) => {
    setActiveJob(null);
    setSelectedRole(roleName);
    setTimeout(() => {
      const el = document.getElementById("apply-form");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
  };

  return (
    <div>
      {/* Hero */}
      <PageHero
        title="Careers & Internships at TAMIZH TECH PRIVATE LIMITED"
        subtitle="Build real electronics and robotics hardware in Coimbatore. Explore our active internship and engineering opportunities."
        breadcrumbActive="Careers"
      />

      <section className="section bg-white py-20">
        <div className="container px-6 max-w-6xl mx-auto">
          {/* Open Positions Section */}
          <div id="open-positions" className="mb-24 scroll-mt-24">
            <AnimatedSection className="mb-12">
              <SectionHeader
                tag="Now Hiring"
                title="Open"
                highlight="Positions"
                subtitle="Hands-on opportunities at our Kurumbapalayam R&D lab in Coimbatore. Submit your application online below."
              />
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {openJobs.map((job) => {
                const roleSelectLabel = getCareerRoleLabel(job);
                return (
                  <AnimatedSection key={job.id}>
                    <article className="h-full flex flex-col justify-between bg-subtle/60 border border-slate-200 hover:border-[#C2410C]/50 hover:shadow-md transition-all rounded-2xl p-6 sm:p-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="px-3 py-1 rounded-full bg-[#C2410C] text-white text-[10px] font-black uppercase tracking-widest">
                            {job.employmentType} • Open
                          </span>
                          {job.department && (
                            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-[#002B66]">
                              {job.department}
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl sm:text-2xl font-black text-[#002B66] font-heading tracking-tight mb-2.5">
                          {job.title}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
                          {job.description}
                        </p>

                        <div className="space-y-2 text-xs text-slate-700 mb-4">
                          {job.duration && (
                            <div className="flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5 text-[#9A3412] shrink-0" />
                              <span className="font-semibold">{job.duration}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#9A3412] shrink-0" />
                            <span>{job.location}</span>
                          </div>
                          {job.eligibility && (
                            <div className="flex items-start gap-2">
                              <GraduationCap className="w-3.5 h-3.5 text-[#9A3412] shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{job.eligibility}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {job.skills.slice(0, 3).map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700"
                            >
                              {skill}
                            </span>
                          ))}
                          {job.skills.length > 3 && (
                            <span className="px-2.5 py-1 rounded-md bg-slate-100 text-[11px] font-semibold text-slate-600">
                              +{job.skills.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80">
                        <button
                          type="button"
                          onClick={() => setActiveJob(job)}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-[#002B66]/25 hover:border-[#002B66] text-[#002B66] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <span>View Details</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyClick(roleSelectLabel)}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-black text-xs uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
                        >
                          <span>Apply Now</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>

          {/* Role Details Popup Modal */}
          {activeJob && (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="career-modal-title"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 backdrop-blur-xs"
              onClick={() => setActiveJob(null)}
            >
              <div
                className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between gap-4 p-6 sm:p-8 border-b border-slate-200 bg-subtle/50 shrink-0">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className="px-3 py-1 rounded-full bg-[#C2410C] text-white text-[10px] font-black uppercase tracking-widest">
                        {activeJob.employmentType} • Open
                      </span>
                      {activeJob.department && (
                        <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#002B66]">
                          {activeJob.department}
                        </span>
                      )}
                    </div>
                    <h3
                      id="career-modal-title"
                      className="text-2xl sm:text-3xl font-black text-[#002B66] font-heading tracking-tight"
                    >
                      {activeJob.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveJob(null)}
                    aria-label="Close role details"
                    className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Scrollable Body */}
                <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
                  {/* Metadata Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {activeJob.duration && (
                      <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600 mb-1">
                          <Clock className="w-3.5 h-3.5 text-[#9A3412]" />
                          <span>Duration</span>
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900">{activeJob.duration}</div>
                      </div>
                    )}
                    <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600 mb-1">
                        <MapPin className="w-3.5 h-3.5 text-[#9A3412]" />
                        <span>Location</span>
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900">{activeJob.location}</div>
                    </div>
                    {activeJob.eligibility && (
                      <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600 mb-1">
                          <GraduationCap className="w-3.5 h-3.5 text-[#9A3412]" />
                          <span>Eligibility</span>
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900">{activeJob.eligibility}</div>
                      </div>
                    )}
                    {activeJob.compensation && (
                      <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600 mb-1">
                          <Briefcase className="w-3.5 h-3.5 text-[#9A3412]" />
                          <span>Compensation</span>
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900">{activeJob.compensation}</div>
                      </div>
                    )}
                  </div>

                  {/* About */}
                  <div>
                    <h4 className="text-sm font-black text-[#002B66] uppercase tracking-wider mb-2 font-heading">
                      About the Internship
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{activeJob.description}</p>
                  </div>

                  {/* 3-Column Details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                      <h4 className="text-xs font-black text-[#002B66] uppercase tracking-wider mb-3 font-heading flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-[#9A3412]" />
                        <span>Key Responsibilities</span>
                      </h4>
                      <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                        {activeJob.responsibilities.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#9A3412] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                      <h4 className="text-xs font-black text-[#002B66] uppercase tracking-wider mb-3 font-heading flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-[#9A3412]" />
                        <span>Who Can Apply</span>
                      </h4>
                      <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                        {activeJob.requirements.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#002B66] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {activeJob.benefits && (
                      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                        <h4 className="text-xs font-black text-[#002B66] uppercase tracking-wider mb-3 font-heading flex items-center gap-2">
                          <Award className="w-4 h-4 text-[#9A3412]" />
                          <span>What You Gain</span>
                        </h4>
                        <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                          {activeJob.benefits.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#9A3412] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="text-xs font-black text-[#002B66] uppercase tracking-wider mb-2.5 font-heading">
                      Skills &amp; Tools
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeJob.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* How to Apply */}
                  {activeJob.howToApply && (
                    <div className="rounded-2xl bg-orange-50/60 border border-orange-200 p-4 text-xs text-slate-700 space-y-1">
                      <div className="font-black text-[#002B66] uppercase tracking-wider">
                        How to Apply
                      </div>
                      <p>
                        Apply online below, or email your resume &amp; college ID details to{" "}
                        <a
                          href={`mailto:${activeJob.howToApply.email}?subject=${encodeURIComponent(activeJob.howToApply.subjectFormat)}`}
                          className="text-[#9A3412] font-bold underline"
                        >
                          {activeJob.howToApply.email}
                        </a>{" "}
                        with subject:{" "}
                        <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded border border-orange-200 inline-block mt-1">
                          {activeJob.howToApply.subjectFormat}
                        </span>
                      </p>
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:px-8 border-t border-slate-200 bg-white shrink-0">
                  {activeJob.howToApply ? (
                    <a
                      href={`https://wa.me/918148045030?text=${encodeURIComponent(
                        `Hi TAMIZH TECH PRIVATE LIMITED, I would like to apply for the ${activeJob.duration || "Internship"} ${activeJob.title} role.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-800 transition-colors"
                    >
                      <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                      <span>WhatsApp: {activeJob.howToApply.whatsapp}</span>
                    </a>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={() => handleApplyClick(getCareerRoleLabel(activeJob))}
                    className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer transition-colors"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Application Form Section */}
          <div id="apply-form" className="mb-24 max-w-4xl mx-auto scroll-mt-24">
            <CareerApplicationForm selectedRole={selectedRole} />
          </div>

          {/* Core Values Section */}
          <div className="mb-24">
            <AnimatedSection className="mb-12">
              <SectionHeader
                tag="Our Culture"
                title="Our Core"
                highlight="Values"
                subtitle="The principles that guide our hardware engineering, manufacturing discipline, and product execution."
              />
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatedSection>
                <Card className="p-10 lg:p-12 hover:border-accent/20">
                  <Zap className="w-12 h-12 text-accent mb-6" />
                  <h3 className="text-xl font-bold text-text-primary uppercase mb-4">Engineering Excellence</h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    We pursue precision in every circuit trace, laser-cut sheet metal tolerance, and firmware loop we deploy.
                  </p>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <Card className="p-10 lg:p-12 hover:border-accent/20">
                  <Brain className="w-12 h-12 text-accent mb-6" />
                  <h3 className="text-xl font-bold text-text-primary uppercase mb-4">Rapid Innovation</h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    We compress prototype-to-product timelines by bringing PCB assembly, 3D printing, and laser cutting under one roof.
                  </p>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <Card className="p-10 lg:p-12 hover:border-accent/20">
                  <Layers className="w-12 h-12 text-accent mb-6" />
                  <h3 className="text-xl font-bold text-text-primary uppercase mb-4">Ownership &amp; Collaboration</h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    Cross-functional collaboration across electronics, mechanical design, embedded systems, and production engineering.
                  </p>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <Card className="p-10 lg:p-12 hover:border-accent/20">
                  <Globe className="w-12 h-12 text-accent mb-6" />
                  <h3 className="text-xl font-bold text-text-primary uppercase mb-4">Made-in-India Hardware</h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    Building reliable electronics and robotics hardware from Coimbatore for startups and industries across India.
                  </p>
                </Card>
              </AnimatedSection>
            </div>
          </div>

          {/* Key Differentiators */}
          <div className="mb-20 text-center">
            <AnimatedSection className="mb-12">
              <SectionHeader tag="Why Join Us" title="Startup" highlight="Environment" />
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <AnimatedSection>
                <Card className="p-10 hover:border-accent/15">
                  <Cpu className="w-12 h-12 text-accent mx-auto mb-6" />
                  <h4 className="text-base font-bold text-text-primary uppercase tracking-wide">
                    Live R&amp;D Hardware Lab
                  </h4>
                </Card>
              </AnimatedSection>
              <AnimatedSection delay={0.1}>
                <Card className="p-10 hover:border-accent/15">
                  <Users className="w-12 h-12 text-accent mx-auto mb-6" />
                  <h4 className="text-base font-bold text-text-primary uppercase tracking-wide">
                    Direct Mentorship &amp; Teamwork
                  </h4>
                </Card>
              </AnimatedSection>
              <AnimatedSection delay={0.2}>
                <Card className="p-10 hover:border-accent/15">
                  <Settings className="w-12 h-12 text-accent mx-auto mb-6" />
                  <h4 className="text-base font-bold text-text-primary uppercase tracking-wide">
                    Hands-On Fabrication Access
                  </h4>
                </Card>
              </AnimatedSection>
            </div>
          </div>

          {/* Direct Outreach CTA */}
          <div className="bg-subtle border border-border p-12 lg:p-16 rounded-3xl text-center max-w-4xl mx-auto">
            <h3 className="text-xl md:text-2xl font-extrabold text-text-primary mb-4 leading-tight max-w-xl mx-auto">
              Prefer direct outreach? Send your resume and project links to our hiring desk
            </h3>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <a href="mailto:tamizhtechpvtltd@gmail.com">
                <Button variant="secondary" size="lg" className="gap-2.5">
                  <Mail className="w-5 h-5 text-accent" /> tamizhtechpvtltd@gmail.com
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
