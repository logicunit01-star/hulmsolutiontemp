import nodemailer from "nodemailer";
import { contactInfo } from "@/lib/contact-info";

export type LeadRecord = {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  industry: string;
  message: string;
  plan: string;
  source: string;
  page: string;
  attribution: Record<string, string>;
  submittedAt: string;
};

const SOURCE_LABELS: Record<string, string> = {
  contact: "Contact Form",
  demo: "Demo Request Form",
  final_cta: "Free Trial / CTA Form",
  industries: "Industries Form",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPageUrl(page: string): string {
  if (!page) return "";
  if (page.startsWith("http://") || page.startsWith("https://")) return page;
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://hulmsolutions.com").replace(/\/$/, "");
  return `${baseUrl}${page.startsWith("/") ? "" : "/"}${page}`;
}

/** Formats lead fields into readable subject, plain-text, and HTML email bodies. */
export function buildLeadEmail(lead: LeadRecord) {
  const sourceLabel = SOURCE_LABELS[lead.source] || lead.source;
  const pageUrl = formatPageUrl(lead.page);
  const attributionEntries = Object.entries(lead.attribution).filter(([, v]) => Boolean(v));

  const rows: Array<[string, string]> = [
    ["Name", lead.name],
    ["Phone / WhatsApp", lead.phone],
    ["Email", lead.email],
    ["Business Name", lead.businessName],
    ["Industry", lead.industry],
    ["Plan", lead.plan],
    ["Form Source", sourceLabel],
    ["Page", pageUrl],
    ["Message", lead.message],
    ["Submitted At", lead.submittedAt],
  ].filter(([, value]) => Boolean(value)) as Array<[string, string]>;

  if (attributionEntries.length > 0) {
    rows.push([
      "Attribution",
      attributionEntries.map(([k, v]) => `${k}=${v}`).join(", "),
    ]);
  }

  const subject = `New ${sourceLabel} lead: ${lead.name}${lead.businessName ? ` (${lead.businessName})` : ""}`;
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");

  const tableRowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#0f2a26;width:160px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#1f2937;white-space:pre-wrap;word-break:break-word;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:640px;margin:0 auto;padding:24px;background:#f9fafb;">
      <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
        <div style="background:#0f2a26;color:#ffffff;padding:20px 24px;">
          <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#7ae582;font-weight:700;">Hulm Solutions Website Lead</div>
          <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;">${escapeHtml(lead.name)}${lead.businessName ? ` — ${escapeHtml(lead.businessName)}` : ""}</h1>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
          ${tableRowsHtml}
        </table>
      </div>
    </div>
  `.trim();

  return {
    subject,
    text,
    html,
    replyTo: lead.email || undefined,
  };
}

function resolveRecipients(): string[] {
  const raw = process.env.LEAD_TO_EMAIL || process.env.SALES_EMAIL || contactInfo.email;
  const list = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return list.length > 0 ? list : [contactInfo.email];
}

async function sendViaSmtp(to: string[], payload: ReturnType<typeof buildLeadEmail>): Promise<boolean> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return false;

  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  const from = process.env.LEAD_FROM_EMAIL?.trim() || `Hulm Website <${user}>`;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });

    await transporter.sendMail({
      from,
      to,
      replyTo: payload.replyTo,
      subject: payload.subject,
      text: payload.text,
      html: payload.html,
    });
    return true;
  } catch (err) {
    console.error("SMTP lead email error:", err);
    return false;
  }
}

async function sendViaResend(to: string[], payload: ReturnType<typeof buildLeadEmail>): Promise<boolean> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) return false;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL?.trim() || "Hulm Website <website@hulmsolutions.com>",
        to,
        reply_to: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("Resend lead email error:", res.status, await res.text());
    }
    return res.ok;
  } catch (err) {
    console.error("Resend lead email network error:", err);
    return false;
  }
}

/**
 * Sends a lead notification email to info@hulmsolutions.com (or LEAD_TO_EMAIL).
 * Prefers cPanel/standard SMTP when configured, falling back to Resend if available.
 */
export async function sendLeadEmail(lead: LeadRecord): Promise<boolean> {
  const to = resolveRecipients();
  const payload = buildLeadEmail(lead);

  const hasSmtp = Boolean(process.env.SMTP_HOST?.trim() && process.env.SMTP_USER?.trim() && process.env.SMTP_PASS);
  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());

  if (!hasSmtp && !hasResend) {
    console.warn(
      `Lead email skipped for ${to.join(", ")}: configure SMTP_HOST/SMTP_USER/SMTP_PASS (cPanel) or RESEND_API_KEY.`,
    );
    return false;
  }

  if (hasSmtp) {
    const sent = await sendViaSmtp(to, payload);
    if (sent) return true;
  }

  if (hasResend) {
    return sendViaResend(to, payload);
  }

  return false;
}
