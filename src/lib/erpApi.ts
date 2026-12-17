/**
 * TAMIZHTECH CENTRALIZED ERP API CLIENT
 * Connects the public website directly to the authoritative TamizhTech ERP.
 * 
 * Production Origin: https://www.tamizhtech.in
 * ERP Base URL: https://tamizhtech-erp.vercel.app
 */

import {
  SubmissionType,
  SubmissionPayloadMap,
  SubmissionEnvelope,
  SubmissionResponse,
  UploadResponse,
  AttachmentMetadata,
  ERPApiError,
} from "@/types/erp";

export const ERP_BASE_URL =
  process.env.NEXT_PUBLIC_ERP_API_BASE_URL || "https://tamizhtech-erp.vercel.app";

const SUBMISSIONS_ENDPOINT = "/api/public-submit";
const UPLOADS_ENDPOINT = "/api/public-upload";

const DEFAULT_TIMEOUT_MS = 25000;
const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];
const ALLOWED_RESUME_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const PRIVACY_POLICY_VERSION = "2026-12-v1";

function inferMimeTypeFromFileName(fileName: string): string | null {
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".pdf")) return "application/pdf";
  if (lower.endsWith(".doc")) return "application/msword";
  if (lower.endsWith(".docx")) {
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  }
  return null;
}

/**
 * Generate a cryptographically secure UUIDv4 for submission idempotency.
 */
export function generateIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Validates resume file locally prior to calling the ERP upload endpoint.
 */
export function validateResumeFileLocally(file: File): { isValid: boolean; error?: string } {
  if (!file) {
    return { isValid: false, error: "Please select a resume file to upload." };
  }

  if (file.size <= 0) {
    return { isValid: false, error: "Selected file is empty. Please choose a valid PDF, DOC, or DOCX file." };
  }

  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return {
      isValid: false,
      error: "Resume file size exceeds the 5MB limit. Please upload a smaller file.",
    };
  }

  const name = file.name.toLowerCase();
  const hasValidExt = ALLOWED_RESUME_EXTENSIONS.some((ext) => name.endsWith(ext));
  if (!hasValidExt) {
    return {
      isValid: false,
      error: "Invalid file type. Please upload a PDF, DOC, or DOCX document (max 5 MB).",
    };
  }

  if (file.type && file.type !== "application/octet-stream" && !ALLOWED_RESUME_MIME_TYPES.includes(file.type)) {
    return {
      isValid: false,
      error: "Invalid file format detected. Only PDF, DOC, or DOCX documents are allowed.",
    };
  }

  return { isValid: true };
}

/**
 * Validates an optional fallback resume URL.
 * Requires https:// and rejects browser-local, extension, or LinkedIn feed/post URLs.
 */
export function validateResumeLink(rawUrl: string): { isValid: boolean; normalized?: string; error?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { isValid: true, normalized: undefined };
  }

  const lower = trimmed.toLowerCase();
  if (lower.startsWith("chrome-extension://") || lower.startsWith("file://")) {
    return {
      isValid: false,
      error: "Browser extension (chrome-extension://) and local (file://) URLs cannot be opened. Please upload your file or paste an https:// link.",
    };
  }

  if (!lower.startsWith("https://")) {
    return {
      isValid: false,
      error: "Resume link must start with https://.",
    };
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname.toLowerCase();
    const isLinkedIn = host === "linkedin.com" || host.endsWith(".linkedin.com");
    if (isLinkedIn && (path.startsWith("/feed") || path.startsWith("/posts") || path.startsWith("/pulse"))) {
      return {
        isValid: false,
        error: "LinkedIn feed or post URLs are not valid resume links. Please upload your resume or paste a direct https:// resume link.",
      };
    }
    return { isValid: true, normalized: parsed.toString() };
  } catch {
    return {
      isValid: false,
      error: "Please enter a valid https:// resume link.",
    };
  }
}

/**
 * Calculates age in whole years from an ISO YYYY-MM-DD date string.
 */
export function calculateAgeFromDob(dob: string): number | null {
  if (!dob || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) return null;
  const [yearStr, monthStr, dayStr] = dob.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  const birthDate = new Date(year, month - 1, day);
  if (
    Number.isNaN(birthDate.getTime()) ||
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    return null;
  }

  const today = new Date();
  if (birthDate > today) return null;

  let age = today.getFullYear() - year;
  const monthDiff = today.getMonth() - (month - 1);
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
    age--;
  }
  return age;
}

export function validateDob(dob: string): { isValid: boolean; age: number | null; error?: string } {
  const trimmed = (dob || "").trim();
  if (!trimmed) {
    return { isValid: false, age: null, error: "Date of birth is required." };
  }
  const age = calculateAgeFromDob(trimmed);
  if (age === null || age < 4 || age > 110) {
    return { isValid: false, age: null, error: "Please enter a valid date of birth." };
  }
  return { isValid: true, age };
}

export function buildComplianceSummary(params: {
  dob: string;
  isMinor: boolean;
  consentVersion: string;
  marketingOptIn: boolean;
  language: string;
  guardian?: { name: string; relation: string; mobile: string; email: string } | null;
  resumeLink?: string;
}): string {
  const parts = [
    `Consent: ${params.consentVersion} (${params.language}, Marketing: ${params.marketingOptIn ? "Yes" : "No"})`,
    `DOB: ${params.dob} (${params.isMinor ? "Minor" : "Adult"})`,
  ];
  if (params.guardian) {
    parts.push(
      `Guardian: ${params.guardian.name} (${params.guardian.relation}, ${params.guardian.mobile}, ${params.guardian.email})`
    );
  }
  if (params.resumeLink) {
    parts.push(`Resume link: ${params.resumeLink}`);
  }
  return parts.join(" | ");
}

export interface EmailAttachmentPayload {
  filename: string;
  content: string; // base64 encoded string
}

/**
 * Submit public form data (RFQ, CONTACT, CAREER, CLUB_REGISTRATION) to the ERP.
 */
export async function submitPublicForm<T extends SubmissionType>(params: {
  type: T;
  idempotencyKey: string;
  payload: SubmissionPayloadMap[T];
  emailAttachments?: EmailAttachmentPayload[];
  timeoutMs?: number;
}): Promise<SubmissionResponse> {
  const { type, idempotencyKey, payload, emailAttachments, timeoutMs = DEFAULT_TIMEOUT_MS } = params;

  if (!idempotencyKey) {
    throw new ERPApiError("Submission idempotency key is required.", 400);
  }

  const envelope: SubmissionEnvelope<T> = {
    type,
    idempotencyKey,
    source: "WEBSITE",
    payload,
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(SUBMISSIONS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(envelope),
      signal: controller.signal,
    });

    clearTimeout(timer);

    let data: any = null;
    try {
      data = await res.json();
    } catch {
      // Body may not be valid JSON in rare gateway crashes
    }

    if (res.ok && data?.success) {
      if (!data.submissionNo) {
        throw new ERPApiError(
          "Submission received but missing confirmation reference. Please contact support.",
          500
        );
      }

      // Trigger multi-recipient email notification (awaited non-fatally so attachments finish sending)
      try {
        const sourcePage = typeof window !== "undefined" ? window.location.href : "Website Direct";
        const emailPayload =
          emailAttachments && emailAttachments.length > 0
            ? { ...payload, attachments: emailAttachments }
            : payload;
        const emailRes = await fetch("/api/lead-notification", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type,
            submissionNo: data.submissionNo,
            payload: emailPayload,
            timestamp: new Date().toISOString(),
            sourcePage,
          }),
        });
        if (!emailRes.ok) {
          console.warn("[LEAD_ALERT_DISPATCH_WARNING] Email notification HTTP error:", emailRes.status);
        }
      } catch (err) {
        console.warn("[LEAD_ALERT_DISPATCH_WARNING] Email notification fetch error:", err);
      }

      return {
        success: true,
        submissionNo: data.submissionNo,
        message: data.message || "Your request has been received successfully.",
        isDuplicate: Boolean(data.isDuplicate),
      };
    }

    // Normalized HTTP status handling
    if (res.status === 409 && data?.code === "IDEMPOTENCY_KEY_REUSE") {
      throw new ERPApiError(
        "This submission could not be retried with the same request token. Please submit the form again.",
        409,
        "IDEMPOTENCY_KEY_REUSE"
      );
    }

    if (res.status === 429 || data?.code === "RATE_LIMIT_EXCEEDED") {
      throw new ERPApiError(
        "Too many requests. Please wait a moment and try again.",
        429,
        "RATE_LIMIT_EXCEEDED"
      );
    }

    if (res.status === 413) {
      throw new ERPApiError(
        "Your submission is too large. Please reduce the content or attachment and try again.",
        413
      );
    }

    if (res.status === 400) {
      const userMessage =
        typeof data?.error === "string" && data.error.trim().length > 0
          ? data.error.replace(/[<>]/g, "")
          : "Please check the information entered and try again.";
      throw new ERPApiError(userMessage, 400, data?.code, data?.details);
    }

    if (res.status >= 500) {
      throw new ERPApiError(
        "Our submission service encountered a temporary error. Please try again in a moment.",
        res.status
      );
    }

    throw new ERPApiError(
      data?.error || "We couldn't process your submission right now. Please try again.",
      res.status
    );
  } catch (err: any) {
    clearTimeout(timer);

    if (err instanceof ERPApiError) {
      throw err;
    }

    if (err.name === "AbortError") {
      throw new ERPApiError(
        "The submission request timed out. Please check your connection and try again.",
        408
      );
    }

    throw new ERPApiError(
      "We couldn't reach our submission service right now. Please try again.",
      0
    );
  }
}

/**
 * Upload a candidate resume file directly to the ERP's private upload service.
 * Returns the attachment metadata to be sent within the subsequent CAREER submission payload.
 */
export async function uploadCareerResume(params: {
  file: File;
  idempotencyKey: string;
  timeoutMs?: number;
  onProgress?: (percent: number) => void;
}): Promise<AttachmentMetadata> {
  const { file, idempotencyKey, timeoutMs = 45000, onProgress } = params;

  // Local pre-validation
  const localCheck = validateResumeFileLocally(file);
  if (!localCheck.isValid) {
    throw new ERPApiError(localCheck.error || "Invalid file.", 400);
  }

  const inferredMime = inferMimeTypeFromFileName(file.name);
  const uploadFile =
    (!file.type || file.type === "application/octet-stream") && inferredMime
      ? new File([file], file.name, { type: inferredMime })
      : file;

  const formData = new FormData();
  formData.append("file", uploadFile);
  formData.append("idempotencyKey", idempotencyKey);

  return new Promise<AttachmentMetadata>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", UPLOADS_ENDPOINT, true);
    xhr.timeout = timeoutMs;
    if (idempotencyKey) {
      xhr.setRequestHeader("x-idempotency-key", idempotencyKey);
    }

    xhr.upload.onprogress = (event) => {
      if (onProgress && event.lengthComputable && event.total > 0) {
        const percent = Math.min(99, Math.max(1, Math.round((event.loaded / event.total) * 100)));
        onProgress(percent);
      }
    };

    xhr.onload = () => {
      let data: UploadResponse | any = null;
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        // Non-JSON response
      }

      if (xhr.status >= 200 && xhr.status < 300 && data?.success) {
        const rawAttachment = data.attachment ?? data.metadata;
        const metadata: AttachmentMetadata = rawAttachment || {
          storageKey: data.storageKey,
          fileName: uploadFile.name,
          mimeType: uploadFile.type || inferredMime || "application/pdf",
          size: uploadFile.size,
        };

        if (!metadata?.storageKey) {
          reject(new ERPApiError("Upload succeeded but storage identifier was missing.", 500));
          return;
        }

        if (onProgress) onProgress(100);
        resolve(metadata);
        return;
      }

      if (xhr.status === 413) {
        reject(new ERPApiError("Your resume is too large. Please upload a file smaller than 5MB.", 413));
        return;
      }

      if (xhr.status === 429) {
        reject(new ERPApiError("Too many upload attempts. Please wait a moment and try again.", 429));
        return;
      }

      if (xhr.status === 400) {
        reject(
          new ERPApiError(
            data?.error || "We couldn't upload your resume. Please check file format and try again.",
            400
          )
        );
        return;
      }

      reject(new ERPApiError(data?.error || "We couldn't upload your resume. Please try again.", xhr.status));
    };

    xhr.ontimeout = () => {
      reject(new ERPApiError("Resume upload timed out. Please check your connection and try again.", 408));
    };

    xhr.onerror = () => {
      reject(new ERPApiError("We couldn't upload your resume. Please try again.", 0));
    };

    xhr.send(formData);
  });
}
