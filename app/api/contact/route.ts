import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactPayload = {
  name: string;
  email: string;
  organization: string;
  interest: string;
  message: string;
};

const MAX_FIELD_LENGTH = 2_000;

function getFormValue(formData: FormData, key: string, maxLength = MAX_FIELD_LENGTH) {
  const value = formData.get(key);
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function contactText(payload: ContactPayload) {
  return [
    "New PedaNova conversation request",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Organization: ${payload.organization || "Not provided"}`,
    `Interest: ${payload.interest || "Not provided"}`,
    "",
    "Message:",
    payload.message
  ].join("\n");
}

function contactHtml(payload: ContactPayload) {
  const rows = [
    ["Name", payload.name],
    ["Email", payload.email],
    ["Organization", payload.organization || "Not provided"],
    ["Interest", payload.interest || "Not provided"]
  ]
    .map(
      ([label, value]) => `
        <tr>
          <th style="padding:10px 12px;text-align:left;background:#f8fafc;border:1px solid #e2e8f0;color:#334155;font:700 13px Arial,sans-serif;">${escapeHtml(label)}</th>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;font:400 14px Arial,sans-serif;">${escapeHtml(value)}</td>
        </tr>
      `
    )
    .join("");

  return `
    <main style="max-width:680px;margin:0 auto;padding:28px 20px;background:#ffffff;">
      <p style="margin:0 0 8px;color:#0369a1;font:800 12px/1.4 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;">PedaNova</p>
      <h1 style="margin:0 0 20px;color:#0f172a;font:900 26px/1.25 Arial,sans-serif;">New conversation request</h1>
      <table style="width:100%;border-collapse:collapse;margin:0 0 20px;">${rows}</table>
      <h2 style="margin:0 0 8px;color:#0f172a;font:800 18px/1.4 Arial,sans-serif;">Message</h2>
      <p style="white-space:pre-wrap;margin:0;color:#334155;font:400 15px/1.7 Arial,sans-serif;">${escapeHtml(payload.message)}</p>
    </main>
  `;
}

export async function POST(request: NextRequest) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ status: "invalid_request" }, { status: 400 });
  }

  if (getFormValue(formData, "_honey")) {
    return NextResponse.json({ status: "sent" });
  }

  const payload: ContactPayload = {
    name: getFormValue(formData, "name", 160),
    email: getFormValue(formData, "email", 320).toLowerCase(),
    organization: getFormValue(formData, "organization", 240),
    interest: getFormValue(formData, "interest", 240),
    message: getFormValue(formData, "message", 4_000)
  };

  if (!payload.name || !isValidEmail(payload.email) || !payload.message) {
    return NextResponse.json({ status: "invalid_request" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_EMAIL_FROM;
  const to = process.env.CONTACT_EMAIL_TO;

  if (!apiKey || !from || !to) {
    return NextResponse.json({ status: "email_not_configured" }, { status: 503 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: "New PedaNova conversation request",
      reply_to: payload.email,
      text: contactText(payload),
      html: contactHtml(payload)
    })
  });

  if (!response.ok) {
    return NextResponse.json({ status: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ status: "sent" });
}
