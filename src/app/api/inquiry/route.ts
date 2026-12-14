import { NextResponse } from "next/server";
import {
  isValidApartmentType,
  normalizeMongolianPhone,
  validateInquiry,
  type InquiryPayload,
} from "@/lib/validation";
import type { InquiryApartmentOption } from "@/data/translations";

const RECIPIENT_EMAIL = "undrakhbold.m@remax.mn";
const EMAIL_SUBJECT = "MONTEK APARTMENT — Шинэ хүсэлт";

const APARTMENT_LABELS: Record<InquiryApartmentOption, string> = {
  general: "Ерөнхий мэдээлэл авах",
  "2-room": "2 өрөө орон сууц (54.2 – 66.5 м²)",
  "3-room": "3 өрөө орон сууц (79.9 м²)",
  commercial: "1–3 давхрын худалдаа, үйлчилгээний талбай",
  "leasing-60": "60 сарын хувь лизингийн нөхцөл тодруулах",
  "type-a": "Type A — 56.2 м² (2 өрөө)",
  "type-b": "Type B — 66.5 м² (2 өрөө)",
  "type-c": "Type C — 79.9 м² (3 өрөө)",
  "type-d": "Type D — 54.2 м² (2 өрөө)",
};

// Basic in-memory rate limiter (5 submissions per 10 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        status: "error",
        message: "Too many requests. Please try again later.",
      },
      { status: 429 }
    );
  }

  let body: Partial<InquiryPayload>;

  try {
    body = (await request.json()) as Partial<InquiryPayload>;
  } catch {
    return NextResponse.json(
      { status: "error", message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot spam trap
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json(
      { status: "error", message: "Spam submission rejected." },
      { status: 400 }
    );
  }

  const errors = validateInquiry(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ status: "invalid", errors }, { status: 400 });
  }

  const apartmentType: InquiryApartmentOption =
    body.apartmentType && isValidApartmentType(body.apartmentType)
      ? body.apartmentType
      : "general";

  const name = (body.name ?? "").trim();
  const phone = normalizeMongolianPhone(body.phone ?? "");
  const email = body.email?.trim() || null;
  const message = body.message?.trim() || null;
  const apartmentLabel = APARTMENT_LABELS[apartmentType];

  const submittedAt = new Intl.DateTimeFormat("mn-MN", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Asia/Ulaanbaatar",
  }).format(new Date());

  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "MONTEK APARTMENT <onboarding@resend.dev>";

  if (!resendApiKey) {
    return NextResponse.json(
      {
        status: "unconfigured",
        message:
          "Inquiry validated, but RESEND_API_KEY is not configured on the server.",
      },
      { status: 503 }
    );
  }

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#F5F3EE;padding:28px;color:#191A18;border:1px solid #D9D0C2;">
      <div style="border-bottom:2px solid #B69B72;padding-bottom:16px;margin-bottom:20px;">
        <p style="margin:0;font-size:11px;letter-spacing:2px;color:#B69B72;text-transform:uppercase;">MONTEK APARTMENT</p>
        <h2 style="margin:6px 0 0 0;font-size:20px;font-weight:600;color:#191A18;">Шинэ хүсэлт хүлээн авлаа</h2>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr>
          <td style="padding:8px 0;color:#6B6A65;width:180px;">Нэр:</td>
          <td style="padding:8px 0;font-weight:600;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#6B6A65;">Утасны дугаар:</td>
          <td style="padding:8px 0;font-weight:600;">+976 ${escapeHtml(phone)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#6B6A65;">Имэйл:</td>
          <td style="padding:8px 0;">${email ? escapeHtml(email) : "Оруулаагүй"}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#6B6A65;">Сонирхож буй сонголт:</td>
          <td style="padding:8px 0;font-weight:600;">${escapeHtml(apartmentLabel)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#6B6A65;vertical-align:top;">Нэмэлт мэдээлэл:</td>
          <td style="padding:8px 0;white-space:pre-wrap;">${message ? escapeHtml(message) : "Оруулаагүй"}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#6B6A65;">Илгээсэн огноо:</td>
          <td style="padding:8px 0;">${escapeHtml(submittedAt)} (Улаанбаатар)</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#6B6A65;">Эх сурвалж:</td>
          <td style="padding:8px 0;">MONTEK APARTMENT Website</td>
        </tr>
      </table>
    </div>
  `;

  const textBody = [
    "MONTEK APARTMENT — Шинэ хүсэлт",
    "----------------------------------------",
    `Нэр: ${name}`,
    `Утасны дугаар: +976 ${phone}`,
    `Имэйл: ${email ?? "Оруулаагүй"}`,
    `Сонирхож буй сонголт: ${apartmentLabel}`,
    `Нэмэлт мэдээлэл: ${message ?? "Оруулаагүй"}`,
    `Илгээсэн огноо: ${submittedAt} (Улаанбаатар)`,
    "Эх сурвалж: MONTEK APARTMENT Website",
  ].join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [RECIPIENT_EMAIL],
        subject: EMAIL_SUBJECT,
        html: htmlBody,
        text: textBody,
        ...(email ? { reply_to: email } : {}),
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          status: "error",
          message: "Email service rejected the delivery request.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ status: "delivered" }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        status: "error",
        message: "Unable to reach email delivery service.",
      },
      { status: 502 }
    );
  }
}
