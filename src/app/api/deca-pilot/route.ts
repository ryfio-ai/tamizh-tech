import crypto from "crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { DECA_INTEREST_CATEGORIES } from "@/data/deca";

const MAX_BODY_BYTES = 128 * 1024; // 128 KB
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 5;

const ALLOWED_ERP_HOSTS = new Set([
  "tamizhtech-erp.vercel.app",
  "erp.tamizhtech.in",
  "localhost",
  "127.0.0.1",
]);

const DEFAULT_RECIPIENTS = [
  "tamizhtechpvtltd@gmail.com",
  "sathishpandiyan126@gmail.com",
  "ryfioai@gmail.com",
  "ttrcstoree@gmail.com",
];

const RECIPIENTS = process.env.LEAD_RECIPIENTS
  ? process.env.LEAD_RECIPIENTS.split(",").map((e) => e.trim()).filter(Boolean)
  : DEFAULT_RECIPIENTS;

const DEFAULT_SENDER =
  process.env.RESEND_FROM_EMAIL || "Tamizh Tech Enquiries <onboarding@resend.dev>";

const rateMap: Map<string, { count: number; resetAt: number }> =
  (globalThis as any).__ttDecaPilotRateMap ||
  ((globalThis as any).__ttDecaPilotRateMap = new Map());

function getVisitorIp(req: Request): string {
  const vercelFwd = req.headers.get("x-vercel-forwarded-for");
  if (vercelFwd) return vercelFwd.split(",")[0].trim();
  const cfIp = req.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "127.0.0.1";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const cur = rateMap.get(ip);
  if (!cur || now > cur.resetAt) {
    if (rateMap.size > 5000) rateMap.clear();
    rateMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  cur.count += 1;
  return cur.count <= RATE_MAX_REQUESTS;
}

function resolveConfiguredErpOrigin(): string {
  const raw = (
    process.env.ERP_API_URL ||
    process.env.NEXT_PUBLIC_ERP_API_BASE_URL ||
    "https://tamizhtech-erp.vercel.app"
  ).trim();
  const parsed = new URL(raw);
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("Invalid ERP API URL protocol.");
  }
  if (!ALLOWED_ERP_HOSTS.has(parsed.hostname.toLowerCase())) {
    throw new Error(`Disallowed ERP API host: ${parsed.hostname}`);
  }
  return parsed.origin;
}

function buildUpstreamProxyHeaders(visitorIp: string): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Origin: "https://www.tamizhtech.in",
    "x-forwarded-for": visitorIp,
    "x-real-ip": visitorIp,
  };
  const secret = (process.env.PUBLIC_PROXY_SECRET || "").trim();
  if (secret) {
    const ts = Date.now().toString();
    const sig = crypto
      .createHmac("sha256", secret)
      .update(`${ts}:${visitorIp}`)
      .digest("hex");
    headers["x-tt-client-ip"] = visitorIp;
    headers["x-tt-proxy-ts"] = ts;
    headers["x-tt-proxy-sig"] = sig;
  }
  return headers;
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const ALLOWED_INTERESTS = new Set<string>(DECA_INTEREST_CATEGORIES);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const visitorIp = getVisitorIp(req);
    if (!checkRateLimit(visitorIp)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please wait a minute before submitting again.",
          code: "RATE_LIMIT_EXCEEDED",
        },
        { status: 429 }
      );
    }

    const contentType = (req.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { success: false, error: "Content-Type must be application/json." },
        { status: 415 }
      );
    }

    const bodyText = await req.text();
    if (Buffer.byteLength(bodyText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: "Payload exceeds allowed size limit." },
        { status: 413 }
      );
    }

    let body: any;
    try {
      body = JSON.parse(bodyText);
    } catch {
      return NextResponse.json(
        { success: false, error: "Malformed JSON request." },
        { status: 400 }
      );
    }

    // Spam honeypot check
    if (
      (typeof body?.website_hp === "string" && body.website_hp.trim().length > 0) ||
      (typeof body?.hp === "string" && body.hp.trim().length > 0)
    ) {
      return NextResponse.json(
        { success: false, error: "Submission rejected." },
        { status: 400 }
      );
    }

    const fullName = cleanText(body?.fullName, 120);
    const organization = cleanText(body?.organization, 160);
    const phone = cleanText(body?.phone, 32);
    const email = cleanText(body?.email, 160).toLowerCase();
    const districtAndState = cleanText(body?.districtAndState, 160);
    const farmLocation = cleanText(body?.farmLocation, 240);
    const broilerCapacity = cleanText(body?.broilerCapacity, 80);
    const shedCount = cleanText(body?.shedCount, 40);
    const litterMethod = cleanText(body?.litterMethod, 180);
    const primaryChallenge = cleanText(body?.primaryChallenge, 1500);
    const interestType = cleanText(body?.interestType, 80);
    const privacyConsent = body?.privacyConsent === true;
    const idempotencyKey = cleanText(body?.idempotencyKey, 128) || crypto.randomUUID();

    // Attribution metadata (server-recorded timestamp)
    const enquiryDate = new Date().toISOString();
    const landingPage = cleanText(body?.landingPage, 300) || "/research-and-development/deca";
    const leadSource = cleanText(body?.leadSource, 120) || "WEBSITE_DECA_PAGE";
    const utmParams = {
      utm_source: cleanText(body?.utm?.utm_source, 120) || undefined,
      utm_medium: cleanText(body?.utm?.utm_medium, 120) || undefined,
      utm_campaign: cleanText(body?.utm?.utm_campaign, 160) || undefined,
      utm_term: cleanText(body?.utm?.utm_term, 120) || undefined,
      utm_content: cleanText(body?.utm?.utm_content, 120) || undefined,
    };

    // Validation
    const errors: Record<string, string> = {};
    if (fullName.length < 2) errors.fullName = "Please enter your full name.";
    if (organization.length < 2) errors.organization = "Please enter your farm or company name.";
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!EMAIL_REGEX.test(email)) errors.email = "Please enter a valid email address.";
    if (districtAndState.length < 2) {
      errors.districtAndState = "Please enter your district and state.";
    }
    if (farmLocation.length < 2) {
      errors.farmLocation = "Please enter your farm location or town.";
    }
    if (!ALLOWED_INTERESTS.has(interestType)) {
      errors.interestType = "Please select a valid type of interest.";
    }
    if (!privacyConsent) {
      errors.privacyConsent = "Data privacy consent is required to submit this enquiry.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Please check the highlighted fields and try again.",
          details: errors,
        },
        { status: 400 }
      );
    }

    // Structured lead classification & CRM pipeline record
    const structuredSummary = [
      `[LEAD CLASSIFICATION: DECA_PILOT]`,
      `Pipeline Stage: NEW`,
      `Assigned Owner: Unassigned`,
      `Enquiry Date: ${enquiryDate}`,
      `Lead Source: ${leadSource}`,
      `Landing Page: ${landingPage}`,
      `Interest Type: ${interestType}`,
      `District & State: ${districtAndState}`,
      `Farm Location: ${farmLocation}`,
      `Approx. Broiler Capacity: ${broilerCapacity || "Not specified"}`,
      `Number of Poultry Sheds: ${shedCount || "Not specified"}`,
      `Current Litter Management Method: ${litterMethod || "Not specified"}`,
      `Primary Operational Challenge: ${primaryChallenge || "Not specified"}`,
      `Data Privacy Consent: Accepted (${enquiryDate})`,
      `UTM Parameters: ${JSON.stringify(utmParams)}`,
    ].join("\n");

    const stateGuess = districtAndState.includes(",")
      ? districtAndState.split(",").slice(-1)[0].trim()
      : "Tamil Nadu";
    const cityGuess = districtAndState.includes(",")
      ? districtAndState.split(",")[0].trim()
      : districtAndState;

    // Compatible ERP submission:
    // Defaults to the frozen ERP contract type ("RFQ") tagged with DECA_PILOT classification
    // so existing ERP instances accept it immediately. Set ERP_SUPPORTS_DECA_PILOT=true once
    // the external ERP adds native DECA_PILOT support.
    const erpType = process.env.ERP_SUPPORTS_DECA_PILOT === "true" ? "DECA_PILOT" : "RFQ";

    const erpEnvelope = {
      type: erpType,
      idempotencyKey,
      source: "WEBSITE",
      payload: {
        name: fullName,
        mobile: phone,
        email,
        company: organization,
        city: cityGuess,
        state: stateGuess,
        country: "India",
        subject: `[DECA_PILOT] ${interestType} — ${organization} (${districtAndState})`,
        message: structuredSummary,
        productRequirements: `DECA — Smart Broiler Poultry Management Robot (${interestType})`,
        technicalRequirements: structuredSummary,
        leadClassification: "DECA_PILOT",
        leadStatus: "NEW",
        assignedOwner: "Unassigned",
      },
    };

    const erpOrigin = resolveConfiguredErpOrigin();
    const erpEndpoint = `${erpOrigin}/api/public/v1/submissions`;

    let submissionNo = "";
    let erpAccepted = false;
    let isDuplicate = false;

    try {
      const upstreamRes = await fetch(erpEndpoint, {
        method: "POST",
        headers: buildUpstreamProxyHeaders(visitorIp),
        body: JSON.stringify(erpEnvelope),
      });

      const responseText = await upstreamRes.text();
      let parsed: any = null;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        // Non-JSON response
      }

      if (upstreamRes.ok && parsed?.success && parsed?.submissionNo) {
        submissionNo = String(parsed.submissionNo);
        erpAccepted = true;
        isDuplicate = Boolean(parsed.isDuplicate);
      } else {
        console.error("[DECA_PILOT_ERP_ERROR]", upstreamRes.status, responseText.slice(0, 500));
        if (upstreamRes.status === 429) {
          return NextResponse.json(
            {
              success: false,
              error: "Too many submissions from your network. Please try again in a minute.",
              code: "RATE_LIMIT_EXCEEDED",
            },
            { status: 429 }
          );
        }
        if (upstreamRes.status === 409 && parsed?.code === "IDEMPOTENCY_KEY_REUSE") {
          return NextResponse.json(
            {
              success: false,
              error: "Duplicate request token detected. Please submit the form again.",
              code: "IDEMPOTENCY_KEY_REUSE",
            },
            { status: 409 }
          );
        }
      }
    } catch (erpErr) {
      console.error("[DECA_PILOT_ERP_UNREACHABLE]", erpErr);
    }

    // Send server-side email alert via Resend if configured (even if ERP is temporarily unavailable)
    let emailSent = false;
    const refNo = submissionNo || `DECA-${Date.now().toString(36).toUpperCase()}`;
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        const formattedTime = new Date(enquiryDate).toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
        });

        const html = `
          <!DOCTYPE html>
          <html>
          <head><meta charset="utf-8"></head>
          <body style="font-family:system-ui,-apple-system,sans-serif;background:#f4f6f9;padding:20px;color:#0f172a;">
            <div style="max-width:620px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
              <div style="background:#002B66;padding:22px;border-bottom:3px solid #FF6B00;color:#fff;">
                <h1 style="margin:0;font-size:19px;">DECA Pilot &amp; Partnership Enquiry</h1>
                <p style="margin:6px 0 0;font-size:12px;color:#cbd5e1;">Classification: DECA_PILOT | Pipeline: NEW | Ref: ${escapeHtml(refNo)}</p>
              </div>
              <div style="padding:22px;">
                <table style="width:100%;border-collapse:collapse;font-size:13px;">
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;width:40%;">Reference No</td><td style="padding:8px;"><strong>${escapeHtml(refNo)}</strong></td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">ERP Synced</td><td style="padding:8px;">${erpAccepted ? "Yes" : "Pending / Retry Required"}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Full Name</td><td style="padding:8px;">${escapeHtml(fullName)}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Farm / Company</td><td style="padding:8px;">${escapeHtml(organization)}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Phone</td><td style="padding:8px;">${escapeHtml(phone)}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Email</td><td style="padding:8px;">${escapeHtml(email)}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">District &amp; State</td><td style="padding:8px;">${escapeHtml(districtAndState)}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Farm Location</td><td style="padding:8px;">${escapeHtml(farmLocation)}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Approx. Broiler Capacity</td><td style="padding:8px;">${escapeHtml(broilerCapacity || "Not specified")}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Number of Sheds</td><td style="padding:8px;">${escapeHtml(shedCount || "Not specified")}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Litter Management Method</td><td style="padding:8px;">${escapeHtml(litterMethod || "Not specified")}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Interest Category</td><td style="padding:8px;">${escapeHtml(interestType)}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Primary Challenge</td><td style="padding:8px;">${escapeHtml(primaryChallenge || "Not specified")}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Lead Source / Landing</td><td style="padding:8px;">${escapeHtml(leadSource)} — ${escapeHtml(landingPage)}</td></tr>
                  <tr><td style="padding:8px;background:#f8fafc;font-weight:600;">Submitted At</td><td style="padding:8px;">${escapeHtml(formattedTime)} (IST)</td></tr>
                </table>
              </div>
              <div style="background:#f8fafc;padding:14px 22px;font-size:11px;color:#64748b;text-align:center;border-top:1px solid #e2e8f0;">
                TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) • Coimbatore, Tamil Nadu
              </div>
            </div>
          </body>
          </html>
        `;

        const sent = await resend.emails.send({
          from: DEFAULT_SENDER,
          to: RECIPIENTS,
          subject: `[DECA_PILOT] ${interestType} — ${organization.slice(0, 60)} (${refNo})`,
          html,
          replyTo: email,
        });
        emailSent = !sent?.error;
        if (sent?.error) {
          console.error("[DECA_PILOT_EMAIL_ERROR]", sent.error);
        }
      } catch (emailErr) {
        console.error("[DECA_PILOT_EMAIL_EXCEPTION]", emailErr);
      }
    }

    if (!erpAccepted && !emailSent) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Our enquiry service is temporarily unavailable. Please try again shortly or email tamizhtechpvtltd@gmail.com.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      submissionNo: refNo,
      classification: "DECA_PILOT",
      leadStatus: "NEW",
      isDuplicate,
      erpSynced: erpAccepted,
      message:
        "Thank you for registering your interest in DECA. Our engineering team will review your submission and contact you regarding next steps. Submission does not guarantee automatic acceptance into pilot trials.",
    });
  } catch (err: any) {
    console.error("[DECA_PILOT_API_ERROR]", err);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to process your enquiry right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
