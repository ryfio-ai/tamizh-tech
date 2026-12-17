import { NextResponse } from "next/server";

const ERP_BASE_URL =
  process.env.NEXT_PUBLIC_ERP_API_BASE_URL || "https://tamizhtech-erp.vercel.app";

const SUBMISSIONS_ENDPOINT = `${ERP_BASE_URL}/api/public/v1/submissions`;

export async function POST(req: Request) {
  try {
    const bodyText = await req.text();
    const clientIp =
      req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "";

    const upstreamHeaders: Record<string, string> = {
      "Content-Type": "application/json",
      Origin: "https://www.tamizhtech.in",
    };

    if (clientIp) {
      upstreamHeaders["x-forwarded-for"] = clientIp;
    }

    const upstreamRes = await fetch(SUBMISSIONS_ENDPOINT, {
      method: "POST",
      headers: upstreamHeaders,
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
