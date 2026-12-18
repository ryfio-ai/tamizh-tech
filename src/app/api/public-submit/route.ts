import crypto from "crypto";
import { NextResponse } from "next/server";

const MAX_BODY_BYTES = 1024 * 1024; // 1 MB (matches ERP /api/public/v1/submissions)
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 10;

const ALLOWED_ERP_HOSTS = new Set([
  "tamizhtech-erp.vercel.app",
  "erp.tamizhtech.in",
  "localhost",
  "127.0.0.1",
]);

const rateMap: Map<string, { count: number; resetAt: number }> =
  (globalThis as any).__ttPublicSubmitRateMap ||
  ((globalThis as any).__ttPublicSubmitRateMap = new Map());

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

function hasTriggeredHoneypot(body: any): boolean {
  if (!body || typeof body !== "object") return false;
  const candidates = [
    body.hp,
    body.website_hp,
    body.honeypot,
    body.payload?.hp,
    body.payload?.website_hp,
    body.payload?.honeypot,
  ];
  return candidates.some((v) => typeof v === "string" && v.trim().length > 0);
}

export async function POST(req: Request) {
  try {
    const visitorIp = getVisitorIp(req);
    if (!checkRateLimit(visitorIp)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Rate limit is 10 requests per minute per IP.",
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

    const contentLength = req.headers.get("content-length");
    if (contentLength && parseInt(contentLength, 10) > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: "Payload exceeds 1MB limit." },
        { status: 413 }
      );
    }

    const bodyText = await req.text();
    if (Buffer.byteLength(bodyText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: "Payload exceeds 1MB limit." },
        { status: 413 }
      );
    }

    let parsedInput: any;
    try {
      parsedInput = JSON.parse(bodyText);
    } catch {
      return NextResponse.json(
        { success: false, error: "Malformed JSON payload." },
        { status: 400 }
      );
    }

    if (hasTriggeredHoneypot(parsedInput)) {
      return NextResponse.json(
        { success: false, error: "Submission rejected." },
        { status: 400 }
      );
    }

    const erpOrigin = resolveConfiguredErpOrigin();
    const submissionsEndpoint = `${erpOrigin}/api/public/v1/submissions`;

    const upstreamRes = await fetch(submissionsEndpoint, {
      method: "POST",
      headers: buildUpstreamProxyHeaders(visitorIp),
      body: bodyText,
    });

    const responseText = await upstreamRes.text();
    let parsed: any = null;
    try {
      parsed = JSON.parse(responseText);
    } catch {
      // Upstream returned non-JSON response
    }

    if (parsed !== null) {
      return NextResponse.json(parsed, { status: upstreamRes.status });
    }

    return new NextResponse(responseText, {
      status: upstreamRes.status,
      headers: { "Content-Type": "text/plain" },
    });
  } catch (err: any) {
    console.error("[PUBLIC_SUBMIT_PROXY_ERROR]", err);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to reach the submission backend right now. Please try again.",
      },
      { status: 502 }
    );
  }
}
