import { NextResponse } from "next/server";
import { Resend } from "resend";

const DEFAULT_RECIPIENTS = [
  "tamizhtechpvtltd@gmail.com",
  "sathishpandiyan126@gmail.com",
  "ryfioai@gmail.com",
  "ttrcstoree@gmail.com",
];

const RECIPIENTS = process.env.LEAD_RECIPIENTS
  ? process.env.LEAD_RECIPIENTS.split(",").map((e) => e.trim()).filter(Boolean)
  : DEFAULT_RECIPIENTS;

const DEFAULT_SENDER = process.env.RESEND_FROM_EMAIL || "TamizhTech Enquiries <onboarding@resend.dev>";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHref(value: unknown, scheme: "tel:" | "mailto:"): string {
  const raw = String(value ?? "").trim();
  if (scheme === "tel:") {
    return `tel:${raw.replace(/[^\d+]/g, "")}`;
  }
  return `mailto:${encodeURIComponent(raw)}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { type, submissionNo, payload, timestamp, sourcePage } = body || {};

    if (!payload || !payload.name || !payload.mobile) {
      return NextResponse.json(
        { error: "Invalid lead payload. Name and mobile are required." },
        { status: 400 }
      );
    }

    const safeType = escapeHtml(type || "ENQUIRY");
    const safeSubmissionNo = escapeHtml(submissionNo || "PENDING");
    const leadName = String(payload.name || "N/A");
    const leadMobile = String(payload.mobile || "N/A");
    const leadEmail = String(payload.email || "Not Provided");
    const companyOrSchool = String(payload.company || payload.institution || payload.location || "N/A");
    const subjectLine = String(payload.subject || payload.position || payload.productRequirements || `${type} Submission`);
    const fullMessage = String(
      payload.message ||
        payload.coverMessage ||
        payload.technicalRequirements ||
        payload.productRequirements ||
        "No detailed message provided."
    );
    const safeSourcePage = escapeHtml(sourcePage || "Website Form");

    const formattedTimestamp = timestamp
      ? new Date(timestamp).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
      : new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    // HTML Email Template (all interpolated fields escaped)
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f9; margin: 0; padding: 20px; color: #1e293b; }
          .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
          .header { background: linear-gradient(135deg, #002B66 0%, #0A1F44 100%); padding: 24px; text-align: left; border-bottom: 3px solid #FF6B00; }
          .header h1 { color: #ffffff; font-size: 20px; margin: 0; font-weight: 700; letter-spacing: -0.5px; }
          .header p { color: #cbd5e1; font-size: 13px; margin: 6px 0 0 0; }
          .badge { display: inline-block; background: #FF6B00; color: #ffffff; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; margin-top: 10px; }
          .body { padding: 24px; }
          .grid { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
          .grid td { padding: 12px 14px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
          .grid td.label { font-weight: 600; color: #64748b; width: 35%; background-color: #f8fafc; }
          .grid td.value { color: #0f172a; font-weight: 500; }
          .highlight { font-weight: 700; color: #002B66; }
          .message-box { background: #f8fafc; border-left: 4px solid #FF6B00; padding: 16px; border-radius: 0 8px 8px 0; margin-top: 16px; }
          .message-box h3 { margin: 0 0 8px 0; font-size: 13px; text-transform: uppercase; color: #475569; letter-spacing: 0.5px; }
          .message-box p { margin: 0; font-size: 14px; line-height: 1.6; color: #334155; white-space: pre-wrap; }
          .footer { background: #f8fafc; padding: 16px 24px; text-align: center; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Tamizh Tech — New Lead Alert</h1>
            <p>Direct website form submission notification</p>
            <div class="badge">${safeType} | Ref: ${safeSubmissionNo}</div>
          </div>
          <div class="body">
            <table class="grid">
              <tr>
                <td class="label">Reference No</td>
                <td class="value highlight">${escapeHtml(submissionNo || "N/A")}</td>
              </tr>
              <tr>
                <td class="label">Customer Name</td>
                <td class="value"><strong>${escapeHtml(leadName)}</strong></td>
              </tr>
              <tr>
                <td class="label">Mobile Number</td>
                <td class="value"><a href="${sanitizeHref(leadMobile, "tel:")}" style="color: #002B66; font-weight: 700; text-decoration: none;">${escapeHtml(leadMobile)}</a></td>
              </tr>
              <tr>
                <td class="label">Email Address</td>
                <td class="value">${leadEmail !== "Not Provided" ? `<a href="${sanitizeHref(leadEmail, "mailto:")}">${escapeHtml(leadEmail)}</a>` : "Not Provided"}</td>
              </tr>
              <tr>
                <td class="label">Company / Institution</td>
                <td class="value">${escapeHtml(companyOrSchool)}</td>
              </tr>
              <tr>
                <td class="label">Subject / Purpose</td>
                <td class="value">${escapeHtml(subjectLine)}</td>
              </tr>
              <tr>
                <td class="label">Source Page</td>
                <td class="value">${safeSourcePage}</td>
              </tr>
              <tr>
                <td class="label">Submitted At</td>
                <td class="value">${escapeHtml(formattedTimestamp)} (IST)</td>
              </tr>
            </table>

            <div class="message-box">
              <h3>Detailed Requirements / Message</h3>
              <p>${escapeHtml(fullMessage)}</p>
            </div>
          </div>
          <div class="footer">
            TAMIZH TECH PRIVATE LIMITED (CIN: U28299TZ2026PTC041878) — Automated Lead System • Coimbatore, Tamil Nadu
          </div>
        </div>
      </body>
      </html>
    `;

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.log(`[LEAD_ALERT_BACKUP_LOG] RESEND_API_KEY not configured. Lead summary:`, {
        submissionNo,
        type,
        recipientCount: RECIPIENTS.length,
      });
      return NextResponse.json({
        success: true,
        emailSent: false,
        message: "RESEND_API_KEY missing; email alert skipped.",
      });
    }

    const resend = new Resend(apiKey);
    const emailSubject = `[New Website Lead - ${String(type || "ENQUIRY").slice(0, 40)}] ${leadName.slice(0, 80)} (${String(submissionNo || "Ref").slice(0, 40)})`;

    const emailOptions: any = {
      from: DEFAULT_SENDER,
      to: RECIPIENTS,
      subject: emailSubject,
      html: htmlContent,
      replyTo: leadEmail !== "Not Provided" && leadEmail.includes("@") ? leadEmail : undefined,
    };

    if (Array.isArray(payload.attachments) && payload.attachments.length > 0) {
      emailOptions.attachments = payload.attachments
        .filter((att: any) => att?.filename && att?.content)
        .map((att: any) => ({
          filename: String(att.filename),
          content: Buffer.from(String(att.content), "base64"),
        }));
    }

    const emailResponse = await resend.emails.send(emailOptions);

    if (emailResponse?.error) {
      console.error("[LEAD_NOTIFICATION_RESEND_ERROR]", emailResponse.error);
      return NextResponse.json(
        {
          success: false,
          emailSent: false,
          error: emailResponse.error.message || "Resend rejected email delivery.",
          details: emailResponse.error,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      emailSent: true,
      data: emailResponse?.data || emailResponse,
    });
  } catch (error: any) {
    console.error("[LEAD_NOTIFICATION_ERROR]", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to dispatch email notification." },
      { status: 500 }
    );
  }
}
