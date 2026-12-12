import { siteConfig } from "@/config/site";
import { HONEYPOT_FIELD, MIN_FILL_MS, serviceOptions, validateEnquiry, type EnquiryInput } from "@/lib/contact";
import { rateLimit } from "@/lib/rate-limit";

/**
 * Enquiry endpoint: validates the form on the server and emails it to the
 * company inbox through the Resend HTTP API. Nothing is stored.
 *
 * Environment variables (server-only, see README):
 *   RESEND_API_KEY  API key from resend.com
 *   EMAIL_FROM      Sender on the domain verified in Resend,
 *                   e.g. "ND MANAGEMENT Website <enquiries@yourdomain.com>"
 *   CONTACT_EMAIL   Inbox that receives enquiries (falls back to
 *                   contact.enquiryInbox in src/config/site.ts)
 */

type ApiResult = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string> };

const json = (body: ApiResult, status: number, headers?: HeadersInit) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const SUBJECT = "New Website Enquiry — ND MANAGEMENT";

function buildEmail(data: EnquiryInput, submittedAt: Date) {
  const service = serviceOptions.find((option) => option.value === data.service)?.label ?? data.service;
  const when = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(submittedAt);
  const telHref = `tel:${data.phone.replace(/[^\d+]/g, "")}`;

  const rows: { label: string; value: string; href?: string }[] = [
    { label: "Client name", value: data.fullName },
    { label: "Company name", value: data.companyName || "Not provided" },
    { label: "Email address", value: data.email, href: `mailto:${data.email}` },
    { label: "Phone number", value: data.phone, href: telHref },
    { label: "Service required", value: service },
    { label: "Submitted", value: `${when} (IST)` },
  ];

  const text = [
    "New website enquiry",
    "",
    ...rows.map((row) => `${row.label}: ${row.value}`),
    "",
    "Message:",
    data.message,
    "",
    "Reply to this email to respond to the client directly.",
  ].join("\n");

  const font = "font-family:Arial,Helvetica,sans-serif";
  const rowHtml = rows
    .map((row) => {
      const value = escapeHtml(row.value);
      const content = row.href
        ? `<a href="${escapeHtml(row.href)}" style="color:#1f5aa6;text-decoration:none">${value}</a>`
        : value;
      return `<tr>
  <td style="${font};font-size:13px;color:#5b6b80;padding:10px 16px 10px 0;border-bottom:1px solid #e2e8f0;vertical-align:top;white-space:nowrap;width:150px">${row.label}</td>
  <td style="${font};font-size:15px;color:#14243a;padding:10px 0;border-bottom:1px solid #e2e8f0;vertical-align:top">${content}</td>
</tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${SUBJECT}</title></head>
<body style="margin:0;padding:0;background:#f6f8fb">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f8fb;padding:24px 12px">
<tr><td align="center">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden">
    <tr><td style="background:#0d2240;padding:24px 28px;border-bottom:4px solid #c9a13b">
      <div style="${font};font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#e2c26a">ND MANAGEMENT</div>
      <div style="${font};font-size:22px;font-weight:bold;color:#ffffff;margin-top:6px">New website enquiry</div>
    </td></tr>
    <tr><td style="padding:24px 28px 8px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rowHtml}</table>
    </td></tr>
    <tr><td style="padding:16px 28px 8px">
      <div style="${font};font-size:13px;color:#5b6b80;margin-bottom:8px">Message</div>
      <div style="${font};font-size:15px;line-height:1.6;color:#14243a;background:#f6f8fb;border-left:3px solid #1f5aa6;padding:14px 16px;white-space:pre-wrap;word-break:break-word">${escapeHtml(data.message)}</div>
    </td></tr>
    <tr><td style="padding:20px 28px 28px;${font};font-size:13px;color:#5b6b80">
      Reply to this email to respond to ${escapeHtml(data.fullName)} directly.<br>
      Sent from the enquiry form on ${escapeHtml(siteConfig.url.replace(/^https?:\/\//, ""))}.
    </td></tr>
  </table>
</td></tr>
</table>
</body></html>`;

  return { subject: SUBJECT, text, html };
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, error: "Unsupported request." }, 415);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.allowed) {
    return json(
      { ok: false, error: "Too many enquiries were sent from your connection. Please try again later, or call us." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 20_000) return json({ ok: false, error: "Your message is too long." }, 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "We could not read your enquiry. Please try again." }, 400);
  }

  // Spam checks: a filled honeypot or an instant submission is treated as a bot.
  // Reply with success so bots get no signal, but send nothing.
  const startedAt = Number(body.startedAt);
  if (body[HONEYPOT_FIELD] || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: true }, 200);
  }

  const result = validateEnquiry(body);
  if (!result.ok) {
    return json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors: result.errors as Record<string, string> }, 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = process.env.CONTACT_EMAIL || siteConfig.contact.enquiryInbox;
  if (!apiKey || !from) {
    console.error("[contact] RESEND_API_KEY or EMAIL_FROM is not set; enquiry not sent.");
    return json({ ok: false, error: "Online enquiries are temporarily unavailable." }, 503);
  }

  const email = buildEmail(result.data, new Date());
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: result.data.email, ...email }),
      signal: AbortSignal.timeout(10_000),
    });
    const sent = (await response.json().catch(() => null)) as { id?: string; message?: string } | null;
    // Success only when Resend accepted the message and returned its id.
    if (!response.ok || !sent?.id) {
      console.error("[contact] Resend rejected the email:", response.status, sent?.message ?? sent);
      return json({ ok: false, error: "We could not send your enquiry right now." }, 502);
    }
    console.info("[contact] Enquiry emailed, Resend id", sent.id);
  } catch (error) {
    console.error("[contact] Failed to reach Resend:", error);
    return json({ ok: false, error: "We could not send your enquiry right now." }, 502);
  }

  return json({ ok: true }, 200);
}
