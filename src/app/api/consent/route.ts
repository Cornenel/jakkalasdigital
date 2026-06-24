import { NextResponse } from "next/server";
import { saveConsentRecord } from "@/lib/consent-storage";
import { consentRecordSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/security";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request) || "unknown";
    const limit = rateLimit(`consent:${ip}`, { limit: 20, windowMs: 60_000 });

    if (!limit.success) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await request.json();
    const parsed = consentRecordSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid consent record" }, { status: 400 });
    }

    await saveConsentRecord(parsed.data);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to record consent" },
      { status: 500 }
    );
  }
}
