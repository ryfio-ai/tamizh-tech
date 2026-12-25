"use client";

import { track as vercelTrack } from "@vercel/analytics";

export interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

const UTM_STORAGE_KEY = "ttrc_utm_attribution";
const firedOnceKeys = new Set<string>();

/**
 * Parses query parameters from URL and saves them in sessionStorage.
 * Safe for client-side execution in Next.js.
 */
export function captureUtmParams(): UTMParams {
  if (typeof window === "undefined") return {};

  try {
    const urlParams = new URLSearchParams(window.location.search);
    const utm: UTMParams = {};

    const source = urlParams.get("utm_source");
    const medium = urlParams.get("utm_medium");
    const campaign = urlParams.get("utm_campaign");
    const term = urlParams.get("utm_term");
    const content = urlParams.get("utm_content");

    if (source) utm.utm_source = source;
    if (medium) utm.utm_medium = medium;
    if (campaign) utm.utm_campaign = campaign;
    if (term) utm.utm_term = term;
    if (content) utm.utm_content = content;

    if (Object.keys(utm).length > 0) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
    }

    return utm;
  } catch (err) {
    console.warn("[Analytics] Error capturing UTM parameters:", err);
    return {};
  }
}

/**
 * Retrieves stored attribution parameters for attaching to form lead submissions.
 */
export function getStoredUtmParams(): UTMParams {
  if (typeof window === "undefined") return {};

  try {
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (err) {
    console.warn("[Analytics] Error reading stored UTM parameters:", err);
  }

  return {};
}

export type MarketingEventName =
  | "page_view"
  | "hero_rfq_click"
  | "product_view"
  | "category_view"
  | "product_enquiry"
  | "request_quote"
  | "quote_modal_open"
  | "quote_submit"
  | "club_join"
  | "store_click"
  | "school_demo"
  | "college_enquiry"
  | "industry_enquiry"
  | "course_enquiry"
  | "contact_submit"
  | "newsletter_signup"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "download"
  | "service_page_view"
  | "service_quote_open"
  | "service_quote_submit"
  | "service_whatsapp_click"
  | "service_contact_click"
  | "service_faq_open"
  | "service_related_service_click"
  | "service_related_product_click"
  | "solution_page_view"
  | "solution_needs_select"
  | "solution_quote_open"
  | "solution_quote_submit"
  | "solution_whatsapp_click"
  | "solution_contact_click"
  | "solution_related_service_click"
  | "solution_related_product_click"
  | "solution_related_course_click"
  | "solution_faq_open"
  | "product_list_view"
  | "product_category_view"
  | "product_configuration_select"
  | "product_enquiry_open"
  | "product_enquiry_submit"
  | "product_whatsapp_click"
  | "product_talk_engineer_click"
  | "product_related_service_click"
  | "product_related_product_click"
  | "product_related_course_click"
  | "product_related_project_click"
  | "product_faq_open"
  | "product_spec_tab_click"
  | "project_list_view"
  | "project_category_view"
  | "project_view"
  | "project_filter"
  | "project_discuss_open"
  | "project_discuss_submit"
  | "project_whatsapp_click"
  | "project_related_service_click"
  | "project_related_product_click"
  | "project_related_course_click"
  | "product_ad_click"
  | "deca_section_view"
  | "deca_product_view"
  | "deca_pilot_click"
  | "deca_pilot_form_start"
  | "deca_pilot_form_submit"
  | "deca_partner_enquiry";

const PII_KEYS = new Set([
  "phone",
  "mobile",
  "mobileNo",
  "email",
  "mail",
  "mailId",
  "customerName",
  "fullName",
  "name",
  "farmLocation",
  "address",
  "farmName",
  "companyName",
]);

/**
 * Dispatches privacy-conscious analytics events without transmitting personally identifiable information.
 * Dispatches to window.dataLayer (Google Analytics 4 / Tag Manager) and Vercel Web Analytics.
 */
export function trackMarketingEvent(
  eventName: MarketingEventName,
  properties?: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === "undefined") return;

  const utm = getStoredUtmParams();

  // Strict PII Protection Guard: Strip personal identifiers before dispatching
  const safeProperties: Record<string, string | number | boolean | undefined> = {};
  if (properties) {
    for (const [key, value] of Object.entries(properties)) {
      if (!PII_KEYS.has(key)) {
        safeProperties[key] = value;
      }
    }
  }

  const payload = {
    event: eventName,
    ...safeProperties,
    ...utm,
    timestamp: new Date().toISOString(),
  };

  // 1. Google Analytics 4 dataLayer integration
  if (Array.isArray((window as any).dataLayer)) {
    (window as any).dataLayer.push(payload);
  }

  // 2. Vercel Web Analytics custom events
  try {
    const vercelData: Record<string, string | number | boolean> = {};
    for (const [key, val] of Object.entries({ ...safeProperties, ...utm })) {
      if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
        vercelData[key] = val;
      }
    }
    vercelTrack(eventName, Object.keys(vercelData).length > 0 ? vercelData : undefined);
  } catch {
    // Non-blocking analytics failure
  }

  // 3. Fallback console logging in development
  if (process.env.NODE_ENV === "development") {
    console.log(`[Marketing Analytics] ${eventName}`, payload);
  }
}

/**
 * Fires an analytics event at most once per dedupeKey in the current page session.
 * Prevents duplicate impression/view/form_start events from React StrictMode or re-renders.
 */
export function trackMarketingEventOnce(
  eventName: MarketingEventName,
  dedupeKey: string,
  properties?: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === "undefined") return;
  const fullKey = `${eventName}:${dedupeKey}`;
  if (firedOnceKeys.has(fullKey)) return;
  firedOnceKeys.add(fullKey);
  trackMarketingEvent(eventName, properties);
}
