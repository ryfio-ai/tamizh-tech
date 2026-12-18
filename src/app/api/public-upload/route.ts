import crypto from "crypto";
import path from "path";
import { NextResponse } from "next/server";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB (matches ERP /api/public/v1/uploads)
const MAX_MULTIPART_BYTES = 6 * 1024 * 1024;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 10;

const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const ALLOWED_ERP_HOSTS = new Set([
  "tamizhtech-erp.vercel.app",
  "erp.tamizhtech.in",
  "localhost",
  "127.0.0.1",
]);

const rateMap: Map<string, { count: number; resetAt: number }> =
  (globalThis as any).__ttPublicUploadRateMap ||
  ((globalThis as any).__ttPublicUploadRateMap = new Map());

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

function buildUpstreamProxyHeaders(visitorIp: string): Record<string, string> {
  const headers: Record<string, string> = {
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

export async function POST(req: Request) {
  try {
    const visitorIp = getVisitorIp(req);
    if (!checkRateLimit(visitorIp)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many upload requests. Rate limit is 10 requests per minute per IP.",
          code: "RATE_LIMIT_EXCEEDED",
        },
        { status: 429 }
      );
    }

    const contentLength = req.headers.get("content-length");
    if (contentLength && parseInt(contentLength, 10) > MAX_MULTIPART_BYTES) {
      return NextResponse.json(
        { success: false, error: "File size exceeds the 5MB maximum limit." },
        { status: 400 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, error: "No file provided." },
        { status: 400 }
      );
    }

    if (file.size <= 0) {
      return NextResponse.json(
        { success: false, error: "Uploaded file is empty." },
        { status: 400 }
      );
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { success: false, error: "File size exceeds the 5MB maximum limit." },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name || "").toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid file format. Only PDF, DOC, or DOCX files are allowed.",
        },
        { status: 400 }
      );
    }

    const idempotencyKey = (req.headers.get("x-idempotency-key") || "").trim();
    const upstreamForm = new FormData();
    upstreamForm.append("file", file, file.name);
    if (idempotencyKey) {
      upstreamForm.append("idempotencyKey", idempotencyKey);
    }

    const upstreamHeaders: Record<string, string> = buildUpstreamProxyHeaders(visitorIp);
    if (idempotencyKey) {
      upstreamHeaders["x-idempotency-key"] = idempotencyKey;
    }

    const erpOrigin = resolveConfiguredErpOrigin();
    const uploadsEndpoint = `${erpOrigin}/api/public/v1/uploads`;

    const upstreamRes = await fetch(uploadsEndpoint, {
      method: "POST",
      headers: upstreamHeaders,
      body: upstreamForm,
    });

    const responseText = await upstreamRes.text();
    let parsed: any = null;
    try {
      parsed = JSON.parse(responseText);
    } catch {
      // Non-JSON response
    }

    if (parsed !== null) {
      return NextResponse.json(parsed, { status: upstreamRes.status });
    }

    return new NextResponse(responseText, {
      status: upstreamRes.status,
      headers: { "Content-Type": "text/plain" },
    });
  } catch (err: any) {
    console.error("[PUBLIC_UPLOAD_PROXY_ERROR]", err);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to reach the upload service right now. Please try again.",
      },
      { status: 502 }
    );
  }
}
