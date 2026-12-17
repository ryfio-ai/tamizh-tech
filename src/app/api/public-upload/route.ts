import { NextResponse } from "next/server";

const ERP_BASE_URL =
  process.env.NEXT_PUBLIC_ERP_API_BASE_URL || "https://tamizhtech-erp.vercel.app";

const UPLOADS_ENDPOINT = `${ERP_BASE_URL}/api/public/v1/uploads`;

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const idempotencyKey = req.headers.get("x-idempotency-key");
    const clientIp =
      req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "";

    const upstreamHeaders: Record<string, string> = {
      Origin: "https://www.tamizhtech.in",
    };

    if (idempotencyKey) {
      upstreamHeaders["x-idempotency-key"] = idempotencyKey;
    }
    if (clientIp) {
      upstreamHeaders["x-forwarded-for"] = clientIp;
    }

    const upstreamRes = await fetch(UPLOADS_ENDPOINT, {
      method: "POST",
      headers: upstreamHeaders,
      body: formData,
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
