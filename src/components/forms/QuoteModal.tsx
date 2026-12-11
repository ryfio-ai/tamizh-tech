"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, AlertCircle, Loader2, ShieldCheck, ArrowRight, Layers, Cpu, Scissors, Printer, Bot, Factory, Wrench, UploadCloud, FileCheck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { trackMarketingEvent } from "@/lib/analytics";
import { COMMON_COUNTRY_CODES } from "@/lib/phoneNormalization";
import { submitPublicForm, generateIdempotencyKey } from "@/lib/erpApi";

export interface ProductEnquiryContext {
  sourceType: "product" | "event";
  productSlug?: string;
  productName: string;
  categorySlug: string;
  sourcePage: string;
  productConfiguration?: string;
  configurationName?: string;
  productConfigurationSku?: string;
  configurationPrice?: number;
  productPrice?: number;
  productSku?: string;
  productCategory?: string;
}

export interface ProjectEnquiryContext {
  sourceType: "project";
  projectSlug: string;
  projectName: string;
  projectCategory: string;
  projectType: "topic" | "completed";
  sourcePage: string;
}

export interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  defaultRequirement?: string;
  productContext?: ProductEnquiryContext;
  projectContext?: ProjectEnquiryContext;
}

const SERVICE_OPTIONS = [
  { id: "pcb-services", label: "PCB Fabrication & Assembly", subtitle: "Design + 1-4L Fab + SMT/THT (PCBA)", icon: Cpu },
  { id: "3d-printing", label: "3D Printing Service", subtitle: "FDM & SLA (PLA, ABS, PETG, TPU)", icon: Printer },
  { id: "laser-cutting", label: "SS Laser Cutting", subtitle: "Stainless Steel SS 304/316 (Not Wood)", icon: Scissors },
  { id: "product-development", label: "Hardware Product Development", subtitle: "Concept to PCB, Enclosure & Batch", icon: Layers },
  { id: "robotics", label: "Robotics & Automation Systems", subtitle: "Custom Autonomous & Kinematic Systems", icon: Bot },
  { id: "industrial-automation", label: "Industrial Automation", subtitle: "PLC, SCADA & Factory Conveyor Lines", icon: Factory },
  { id: "custom-engineering", label: "Custom Hardware Engineering", subtitle: "Bespoke Prototyping & R&D", icon: Wrench },
];

const MAX_CAD_BYTES = 25 * 1024 * 1024; // 25 MB
const ALLOWED_CAD_EXTENSIONS = [".zip", ".rar", ".7z", ".gbr", ".gerber", ".step", ".stp", ".stl", ".dxf", ".dwg", ".pdf", ".csv", ".xlsx", ".3mf", ".obj"];

export function QuoteModal({ isOpen, onClose, defaultService, defaultRequirement, productContext, projectContext }: QuoteModalProps) {
  const [selectedService, setSelectedService] = useState<string>("3d-printing");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    mobile: "",
    phone: "",
    organization: "",
    city: "Coimbatore",
    requirement: defaultRequirement || "",
    // Service-specific optional details
    quantity: "1",
    hasDesign: "Yes, 3D model/CAD ready",
    partCategory: "Prototypes",
    material: "PLA (High Precision & Smooth Finish)",
    laserMaterial: "Stainless Steel SS 304",
    pcbLayers: "2-Layer",
    preferredCallback: "WhatsApp" as "WhatsApp" | "Phone" | "Email",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [leadId, setLeadId] = useState("");
  const [idempotencyKey, setIdempotencyKey] = useState<string>("");
  const [cadFile, setCadFile] = useState<{ name: string; size: number; base64: string } | null>(null);
  const [fileError, setFileError] = useState("");

  const handleCadFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const file = e.target.files?.[0];
    if (!file) {
      setCadFile(null);
      return;
    }
    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_CAD_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      setFileError("Unsupported format. Upload Gerber, STEP, STL, DXF, DWG, PDF, BOM (.csv/.xlsx), or ZIP.");
      setCadFile(null);
      return;
    }
    if (file.size > MAX_CAD_BYTES) {
      setFileError("File size exceeds 25 MB limit. Please compress into a ZIP under 25 MB.");
      setCadFile(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const resultStr = String(reader.result || "");
      const base64Part = resultStr.includes(",") ? resultStr.split(",")[1] : resultStr;
      setCadFile({ name: file.name, size: file.size, base64: base64Part });
    };
    reader.onerror = () => {
      setFileError("Failed to read selected file. Please try again.");
      setCadFile(null);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (projectContext) {
      setSelectedService("custom-engineering");
      if (!formData.requirement) {
        const typeLabel = projectContext.projectType === "completed" ? "Completed Project Showcase" : "Project Topic Concept";
        setFormData(prev => ({
          ...prev,
          requirement: `Project Discussion: ${projectContext.projectName} (${typeLabel} | Category: ${projectContext.projectCategory}). Engineering requirements/collaboration details: `,
        }));
      }
    } else if (productContext) {
      setSelectedService("product-development");
      if (!formData.requirement) {
        const configStr = productContext.configurationName ? ` [Configuration: ${productContext.configurationName}]` : "";
        const isWheel = productContext.productSlug?.includes("wheel");
        setFormData(prev => ({
          ...prev,
          requirement: isWheel
            ? `Enquiry for ${productContext.productName}. Quantity needed (sets of 4 or individual pcs): `
            : `Enquiry for ${productContext.productName}${configStr}. Quantity needed / application requirements: `,
        }));
      }
    } else if (defaultService) {
      const match = SERVICE_OPTIONS.find(s => s.id === defaultService || s.label.toLowerCase() === defaultService.toLowerCase());
      if (match) setSelectedService(match.id);
    }
  }, [defaultService, productContext, projectContext]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      // Reset status on close if success
      if (status === "success") {
        setStatus("idle");
        setLeadId("");
      }
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, status]);

  if (!isOpen) return null;

  const currentServiceObj = SERVICE_OPTIONS.find(s => s.id === selectedService) || SERVICE_OPTIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    // 1. Client-Side Validation
    const trimmedName = formData.name.trim();
    if (!trimmedName || trimmedName.length < 2) {
      setErrorMessage("Please enter your full name (minimum 2 characters).");
      return;
    }

    const pref = (formData.preferredCallback || "WhatsApp").toLowerCase();
    const cleanMobile = formData.mobile.replace(/\D/g, "");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const trimmedEmail = formData.email.trim().toLowerCase();

    if (!cleanMobile || cleanMobile.length !== 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (trimmedEmail && !emailRegex.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      // Build structured requirement message
      let specificNotes = "";
      if (projectContext) {
        const typeLabel = projectContext.projectType === "completed" ? "Completed Project" : "Project Topic";
        specificNotes = `Project Enquiry: ${projectContext.projectName} [Slug: ${projectContext.projectSlug}] | Type: ${typeLabel} | Category: ${projectContext.projectCategory} | Source: ${projectContext.sourcePage}`;
      } else if (productContext) {
        const configNote = productContext.configurationName || productContext.productConfiguration
          ? ` | Configuration: ${productContext.configurationName || productContext.productConfiguration}${productContext.configurationPrice ? ` (₹${productContext.configurationPrice.toLocaleString("en-IN")})` : ""}${productContext.productConfigurationSku ? ` [SKU: ${productContext.productConfigurationSku}]` : ""}`
          : "";
        specificNotes = `Product Enquiry: ${productContext.productName} [Slug: ${productContext.productSlug}]${configNote} | Category: ${productContext.categorySlug} | Source: ${productContext.sourcePage}`;
      } else {
        specificNotes = `Selected Category: ${currentServiceObj.label} (${currentServiceObj.subtitle})`;
      }

      if (selectedService === "3d-printing") {
        specificNotes += ` | Quantity: ${formData.quantity} | Part Type: ${formData.partCategory} | Material: ${formData.material} | CAD Status: ${formData.hasDesign}`;
      } else if (selectedService === "laser-cutting") {
        specificNotes += ` | Quantity: ${formData.quantity} | Material: ${formData.laserMaterial} (SS Metal Only) | CAD/DXF Status: ${formData.hasDesign}`;
      } else if (selectedService === "pcb-services") {
        specificNotes += ` | Quantity: ${formData.quantity} | Schematic Status: ${formData.hasDesign} | Board Spec: ${formData.pcbLayers}`;
      }

      if (cadFile) {
        specificNotes += ` | Attached CAD/Design File: ${cadFile.name} (${Math.round(cadFile.size / 1024)} KB)`;
      }

      const fullMessage = formData.requirement
        ? `${specificNotes}\n\nCustomer Requirements:\n${formData.requirement}`
        : specificNotes;

      const leadType = projectContext ? "Project Enquiry" : (productContext ? "Product Enquiry" : "Quote");
      const source = projectContext ? `Project: ${projectContext.sourcePage}` : (productContext ? `Product: ${productContext.sourcePage}` : "Navbar / Footer Get a Quote");
      const subject = projectContext
        ? `Project Discussion: ${projectContext.projectName} (${projectContext.projectType === "completed" ? "Completed" : "Topic"}) - ${trimmedName}`
        : (productContext
            ? `Product Enquiry: ${productContext.productName}${productContext.configurationName ? ` (${productContext.configurationName})` : ""} (${productContext.categorySlug}) - ${trimmedName}`
            : `Quote Request: ${currentServiceObj.label} - ${trimmedName}`);

      const parsedQty = parseInt(formData.quantity, 10);
      const numericQuantity = isNaN(parsedQty) || parsedQty <= 0 ? 1 : parsedQty;

      // Preserve stable idempotency key for this submission attempt
      const activeKey = idempotencyKey || generateIdempotencyKey();
      if (!idempotencyKey) {
        setIdempotencyKey(activeKey);
      }

      const result = await submitPublicForm({
        type: "RFQ",
        idempotencyKey: activeKey,
        payload: {
          name: trimmedName,
          mobile: `${formData.countryCode} ${cleanMobile}`,
          email: trimmedEmail || undefined,
          company: formData.organization || undefined,
          city: formData.city || "Coimbatore",
          state: "Tamil Nadu",
          country: "India",
          subject,
          message: fullMessage,
          productRequirements: projectContext ? projectContext.projectName : (productContext ? productContext.productName : currentServiceObj.label),
          quantity: numericQuantity,
          configurationRequirements: productContext?.configurationName || productContext?.productConfiguration || undefined,
        },
        emailAttachments: cadFile ? [{ filename: cadFile.name, content: cadFile.base64 }] : undefined,
      });

      const hasAttachment = Boolean(cadFile);
      setLeadId(result.submissionNo);
      setStatus("success");
      setCadFile(null);
      setIdempotencyKey(""); // Reset on genuine success so subsequent requests get a new token

      trackMarketingEvent("quote_submit", {
        service: selectedService,
        quantity: numericQuantity,
        hasAttachment,
        leadId: result.submissionNo,
      });

      // Dispatch structured GA4 / GTM telemetry for product enquiry submission
      if (productContext) {
        trackMarketingEvent("product_enquiry_submit", {
          productSlug: productContext.productSlug,
          productName: productContext.productName,
          product_name: productContext.productName,
          productSku: productContext.productConfigurationSku || productContext.productSku,
          product_sku: productContext.productConfigurationSku || productContext.productSku,
          productPrice: productContext.configurationPrice || productContext.productPrice,
          product_price: productContext.configurationPrice || productContext.productPrice,
          productCategory: productContext.productCategory || productContext.categorySlug,
          product_category: productContext.productCategory || productContext.categorySlug,
          configuration: productContext.configurationName || productContext.productConfiguration,
          sourcePage: productContext.sourcePage,
          leadId: result.submissionNo,
        });
      }
    } catch (err: any) {
      if (err.code === "IDEMPOTENCY_KEY_REUSE") {
        setIdempotencyKey(""); // Allow a fresh token on next attempt
      }
      setErrorMessage(err.message || "Network Error: Unable to transmit quote request.");
      setStatus("error");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Get a Quote"
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]" />
            <h2 className="text-lg font-bold text-slate-900 font-heading">
              {productContext ? "Product Technical Enquiry" : "Request a Technical Quote"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close quote modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {status === "success" ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mx-auto text-green-600">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Your Quote Request Has Been Received!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our engineering team at Coimbatore has received your requirement for <strong className="text-[#FF6B00]">{currentServiceObj.label}</strong>.
              </p>
              <div className="inline-block p-4 bg-slate-50 border border-slate-200 rounded-xl text-left text-xs space-y-1">
                <div className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Reference Tracking ID</div>
                <div className="font-mono font-bold text-base text-slate-900">{leadId}</div>
                <div className="text-slate-500">Official confirmation dispatched to {formData.email}</div>
              </div>
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-semibold text-sm rounded-xl shadow-sm transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {projectContext && (
                <div className="p-3.5 bg-orange-50/70 border border-orange-200 rounded-xl flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF6B00] block">
                      {projectContext.projectType === "completed" ? "Completed Project Showcase" : "Project Topic Concept"}
                    </span>
                    <span className="font-bold text-sm text-slate-900">{projectContext.projectName}</span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-600 bg-white px-2.5 py-1 rounded-md border border-orange-100 shadow-2xs">
                    {projectContext.projectCategory}
                  </span>
                </div>
              )}

              {productContext && (
                <div className="p-3.5 bg-orange-50/70 border border-orange-200 rounded-xl flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF6B00] block">Enquiring For</span>
                    <span className="font-bold text-sm text-slate-900">{productContext.productName}</span>
                    {(productContext.configurationName || productContext.productConfiguration) && (
                      <div className="text-xs text-slate-700 mt-0.5 flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-slate-500">Configuration:</span>
                        <span className="font-bold text-[#FF6B00]">
                          {productContext.configurationName || (productContext.productConfiguration === "with-battery" ? "With Battery" : "Without Battery")}
                          {productContext.configurationPrice ? ` - ₹${productContext.configurationPrice.toLocaleString("en-IN")}` : ""}
                        </span>
                        {productContext.productConfigurationSku && (
                          <span className="font-mono text-slate-500 text-[11px]">
                            (SKU #{productContext.productConfigurationSku})
                          </span>
                        )}
                      </div>
                    )}
                    {(productContext.categorySlug === "robotics-components" || productContext.productSlug?.includes("wheel")) && (
                      <div className="mt-2 text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-2.5 py-1.5 leading-relaxed">
                        <strong className="font-semibold">Note:</strong> Catalogue pricing is per set of 4 pcs. Need fewer than 4 pcs? State your requested quantity below for custom pricing.
                      </div>
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-slate-600 bg-white px-2.5 py-1 rounded-md border border-orange-100 shadow-2xs shrink-0 self-start">
                    {productContext.categorySlug}
                  </span>
                </div>
              )}

              {/* Question 1: What do you need? */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  1. What do you need? <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {SERVICE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const isSelected = selectedService === opt.id;
                    return (
                      <button
                        type="button"
                        key={opt.id}
                        onClick={() => setSelectedService(opt.id)}
                        className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                          isSelected
                            ? "border-[#FF6B00] bg-orange-50/70 text-slate-900 shadow-2xs"
                            : "border-slate-200 hover:border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className={`w-4 h-4 ${isSelected ? "text-[#FF6B00]" : "text-slate-400"}`} />
                          <span className="text-xs font-bold truncate">{opt.label}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 line-clamp-1">{opt.subtitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Service specific contextual parameters */}
              {(selectedService === "3d-printing" || selectedService === "laser-cutting" || selectedService === "pcb-services") && (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs">
                  <div className="font-bold text-slate-700 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-[#FF6B00]" />
                      <span>{currentServiceObj.label} Specifications</span>
                    </div>
                    {selectedService === "laser-cutting" && (
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
                        Metal Only (Not Wood)
                      </span>
                    )}
                    {selectedService === "3d-printing" && (
                      <span className="text-[10px] font-bold text-orange-700 bg-orange-100 px-2 py-0.5 rounded">
                        PLA &bull; PETG &bull; TPU
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Estimated Quantity</label>
                      <input
                        type="text"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        placeholder="e.g. 1 unit, 5 prototypes, 100 pcs"
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-[#FF6B00]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">CAD / Design Readiness</label>
                      <select
                        value={formData.hasDesign}
                        onChange={(e) => setFormData({ ...formData, hasDesign: e.target.value })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-[#FF6B00]"
                      >
                        <option value="Yes, 3D model/CAD ready">Yes, CAD / 3D Model / DXF is ready</option>
                        <option value="Need CAD / 3D Design Support">Need Design / CAD Assistance</option>
                        <option value="Have Rough Dimensions Only">Have Rough Sketch / Dimensions</option>
                      </select>
                    </div>

                    {/* 3D Printing specific fields */}
                    {selectedService === "3d-printing" && (
                      <>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">Print Material *</label>
                          <select
                            value={formData.material}
                            onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                            className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-[#FF6B00]"
                          >
                            <option value="PLA (High Precision & Smooth Finish)">PLA (High Precision & Smooth Finish)</option>
                            <option value="PETG (High Strength & Durability)">PETG (High Strength & Durability)</option>
                            <option value="TPU (Flexible & Impact Resistant)">TPU (Flexible & Impact Resistant)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">Part Type *</label>
                          <select
                            value={formData.partCategory}
                            onChange={(e) => setFormData({ ...formData, partCategory: e.target.value })}
                            className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-[#FF6B00]"
                          >
                            <option value="Prototypes">Prototypes</option>
                            <option value="Custom Parts">Custom Parts</option>
                            <option value="Robotic Components">Robotic Components</option>
                            <option value="Miniatures">Miniatures</option>
                            <option value="Enclosures / Housings">Enclosures / Housings</option>
                          </select>
                        </div>
                      </>
                    )}

                    {/* Laser Cutting specific fields */}
                    {selectedService === "laser-cutting" && (
                      <>
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">Laser Cutting Material (Stainless Steel Only) *</label>
                          <select
                            value={formData.laserMaterial}
                            onChange={(e) => setFormData({ ...formData, laserMaterial: e.target.value })}
                            className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-[#FF6B00]"
                          >
                            <option value="Stainless Steel SS 304">Stainless Steel (SS 304 - Standard Engineering Grade)</option>
                            <option value="Stainless Steel SS 316">Stainless Steel (SS 316 - High Corrosion Resistant)</option>
                            <option value="Custom Stainless Steel Sheet Metal">Custom Stainless Steel Sheet Metal / Brackets</option>
                          </select>
                          <p className="text-[10px] text-slate-500 mt-1">
                            * We specialize exclusively in stainless steel and sheet metal cutting. We do not provide wood, MDF, or acrylic laser cutting.
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Contact Details */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    2. Contact & Project Details <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-slate-500 text-[11px]">Preferred Contact:</span>
                    <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                      {(["WhatsApp", "Phone", "Email"] as const).map((mode) => (
                        <button
                          type="button"
                          key={mode}
                          onClick={() => setFormData({ ...formData, preferredCallback: mode })}
                          className={`px-2 py-0.5 text-[11px] font-semibold rounded-md transition-all ${
                            formData.preferredCallback === mode
                              ? "bg-[#FF6B00] text-white shadow-2xs"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Anand R"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Organization / College / Company</label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. PSG Tech / Private Ltd / Student"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address {formData.preferredCallback === "Email" && <span className="text-red-500">*</span>}
                    </label>
                    <input
                      type="email"
                      required={formData.preferredCallback === "Email"}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@email.com"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number (10 digits) <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={formData.countryCode}
                        onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                        className="w-[95px] px-2 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900 focus:outline-none focus:border-[#FF6B00]"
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
                        required
                        maxLength={10}
                        value={formData.mobile}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, "");
                          if (val.length === 12 && val.startsWith("91")) {
                            val = val.slice(2);
                          }
                          val = val.slice(0, 10);
                          setFormData({ ...formData, mobile: val, phone: `${formData.countryCode} ${val}`.trim() });
                        }}
                        placeholder="9876543210"
                        className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#FF6B00] font-mono tracking-wide"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-0.5 block">
                      Enter 10-digit national mobile number (country code is set separately)
                    </span>
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Upload Design / CAD Files <span className="text-slate-400 font-normal">(Optional • Gerber, STEP, STL, DXF, ZIP — Max 25 MB)</span>
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      id="quote-modal-cad-upload"
                      accept=".zip,.rar,.7z,.gbr,.gerber,.step,.stp,.stl,.dxf,.dwg,.pdf,.csv,.xlsx,.3mf,.obj"
                      onChange={handleCadFileChange}
                      className="hidden"
                    />
                    {!cadFile ? (
                      <label
                        htmlFor="quote-modal-cad-upload"
                        className="flex items-center justify-between border border-dashed border-slate-300 hover:border-[#FF6B00] rounded-lg px-3.5 py-2.5 cursor-pointer bg-slate-50 hover:bg-orange-50/40 transition-colors"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          <UploadCloud className="w-4 h-4 text-[#FF6B00]" />
                          <span>Attach Gerber, STEP, STL, DXF or ZIP...</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">Max 25 MB</span>
                      </label>
                    ) : (
                      <div className="flex items-center justify-between border border-emerald-300 bg-emerald-50 rounded-lg px-3.5 py-2">
                        <div className="flex items-center gap-2 overflow-hidden">
                          <FileCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="text-xs font-bold text-slate-800 truncate">{cadFile.name}</span>
                          <span className="text-[10px] font-mono text-slate-500 shrink-0">
                            ({Math.round(cadFile.size / 1024)} KB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCadFile(null)}
                          className="text-[11px] font-bold text-red-600 hover:underline ml-2 shrink-0"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                    {fileError && <p className="text-[11px] text-red-600 font-semibold mt-1">{fileError}</p>}
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Project Requirements / Notes</label>
                  <textarea
                    rows={3}
                    value={formData.requirement}
                    onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                    placeholder="Describe your dimensions, material, deadline, or engineering specifications..."
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>
              </div>

              {/* Error prompt */}
              {errorMessage && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Submit CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Verified Coimbatore Engineering Response</span>
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-bold text-sm rounded-xl shadow-sm transition-colors disabled:opacity-50"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Quote...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Quote Request</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
