"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import CareerApplicationForm from "@/components/forms/CareerApplicationForm";
import { careers } from "@/data/careers";

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<string>(
    "PCB Design Development Intern (6-Month Unpaid)"
  );

  const openJobs = careers.filter((job) => job.published && job.status === "open");

  const handleApplyClick = (roleName: string) => {
    setSelectedRole(roleName);
    const el = document.getElementById("apply-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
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

            <div className="space-y-10">
              {openJobs.map((job) => {
                const roleSelectLabel = `${job.title} (6-Month Unpaid)`;
                return (
                  <AnimatedSection key={job.id}>
                    <div className="bg-subtle/60 border-2 border-slate-200 hover:border-accent/40 transition-colors rounded-3xl p-7 sm:p-10 shadow-sm">
                      {/* Top Header */}
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-200/80">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="px-3 py-1 rounded-full bg-accent text-white text-[10px] font-black uppercase tracking-widest">
                              {job.employmentType} • Open
                            </span>
                            {job.department && (
                              <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#002B66]">
                                {job.department}
                              </span>
                            )}
                          </div>
                          <h3 className="text-2xl sm:text-3xl font-black text-[#002B66] font-heading tracking-tight">
                            {job.title}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleApplyClick(roleSelectLabel)}
                          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF6A00] hover:bg-[#E05300] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-orange-500/25 transition-all hover:scale-105 cursor-pointer shrink-0"
                        >
                          <span>Apply Now</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Key Metadata Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-b border-slate-200/80">
                        {job.duration && (
                          <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">
                              <Clock className="w-3.5 h-3.5 text-accent" />
                              <span>Duration</span>
                            </div>
                            <div className="text-sm font-bold text-slate-900">{job.duration}</div>
                          </div>
                        )}

                        <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">
                            <MapPin className="w-3.5 h-3.5 text-accent" />
                            <span>Location</span>
                          </div>
                          <div className="text-sm font-bold text-slate-900">{job.location}</div>
                        </div>

                        {job.eligibility && (
                          <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">
                              <GraduationCap className="w-3.5 h-3.5 text-accent" />
                              <span>Eligibility</span>
                            </div>
                            <div className="text-sm font-bold text-slate-900">{job.eligibility}</div>
                          </div>
                        )}

                        {job.compensation && (
                          <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">
                              <Briefcase className="w-3.5 h-3.5 text-accent" />
                              <span>Compensation</span>
                            </div>
                            <div className="text-sm font-bold text-slate-900">{job.compensation}</div>
                          </div>
                        )}
                      </div>

                      {/* About the Internship */}
                      <div className="py-6 border-b border-slate-200/80">
                        <h4 className="text-base font-black text-[#002B66] uppercase tracking-wide mb-3 font-heading">
                          About the Internship
                        </h4>
                        <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
                          {job.description}
                        </p>
                      </div>

                      {/* 3-Section Breakdown: Responsibilities, Qualifications, Benefits */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-8 border-b border-slate-200/80">
                        {/* Key Responsibilities */}
                        <div className="bg-white rounded-2xl p-6 border border-slate-200/90">
                          <h4 className="text-sm font-black text-[#002B66] uppercase tracking-wider mb-4 font-heading flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-accent" />
                            <span>Key Responsibilities</span>
                          </h4>
                          <ul className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {job.responsibilities.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Who Can Apply */}
                        <div className="bg-white rounded-2xl p-6 border border-slate-200/90">
                          <h4 className="text-sm font-black text-[#002B66] uppercase tracking-wider mb-4 font-heading flex items-center gap-2">
                            <GraduationCap className="w-4 h-4 text-accent" />
                            <span>Who Can Apply</span>
                          </h4>
                          <ul className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {job.requirements.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-[#002B66] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* What You Gain */}
                        {job.benefits && (
                          <div className="bg-white rounded-2xl p-6 border border-slate-200/90">
                            <h4 className="text-sm font-black text-[#002B66] uppercase tracking-wider mb-4 font-heading flex items-center gap-2">
                              <Award className="w-4 h-4 text-accent" />
                              <span>What You Gain</span>
                            </h4>
                            <ul className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {job.benefits.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* How to Apply Footer Box */}
                      {job.howToApply && (
                        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                            <div className="font-black text-[#002B66] uppercase tracking-wider text-xs">
                              How to Apply
                            </div>
                            <p>
                              Apply using the online application form below, or email your resume &amp; college ID details to{" "}
                              <a
                                href={`mailto:${job.howToApply.email}?subject=${encodeURIComponent(job.howToApply.subjectFormat)}`}
                                className="text-accent font-bold underline"
                              >
                                {job.howToApply.email}
                              </a>{" "}
                              with subject:{" "}
                              <span className="font-mono text-xs bg-white px-2 py-0.5 rounded border border-slate-200 inline-block mt-1">
                                {job.howToApply.subjectFormat}
                              </span>
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 shrink-0">
                            <a
                              href={`https://wa.me/918148045030?text=${encodeURIComponent(
                                `Hi TAMIZH TECH PRIVATE LIMITED, I would like to apply for the 6-Month ${job.title} role.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-800 transition-colors"
                            >
                              <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                              <span>WhatsApp: {job.howToApply.whatsapp}</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => handleApplyClick(roleSelectLabel)}
                              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF6A00] hover:bg-[#E05300] text-white text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer transition-colors"
                            >
                              <span>Apply Online</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>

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
              <a href="mailto:info@tamizhtech.in">
                <Button variant="secondary" size="lg" className="gap-2.5">
                  <Mail className="w-5 h-5 text-accent" /> info@tamizhtech.in
                </Button>
              </a>
              <a href="mailto:career@tamizhtech.in">
                <Button variant="outline" size="lg" className="gap-2.5">
                  <Mail className="w-5 h-5 text-accent" /> career@tamizhtech.in
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
