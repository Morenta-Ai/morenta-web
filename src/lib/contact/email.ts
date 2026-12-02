import { Resend } from "resend";
import type { ContactMessage } from "./schema";

type EmailConfig = {
  apiKey: string;
  from: string;
  to: string;
};

/** Reads the email settings from the environment, or returns null when any are missing. */
export function readEmailConfig(): EmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) return null;
  return { apiKey, from, to };
}

/** Escapes text for safe use inside HTML. */
function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Returns the label and value rows that make up the enquiry email. */
function enquiryRows(message: ContactMessage): [string, string][] {
  return [
    ["Name", message.name],
    ["Email", message.email],
    ["Company", message.company || "Not given"],
    ["Service", message.service],
    ["Timeline", message.timeline],
  ];
}

function renderText(message: ContactMessage): string {
  const rows = enquiryRows(message).map(([label, value]) => `${label}: ${value}`);
  return [...rows, "", message.message].join("\n");
}

function renderHtml(message: ContactMessage): string {
  const rows = enquiryRows(message)
    .map(([label, value]) => `<tr><td style="padding:4px 16px 4px 0;color:#5f6678">${label}</td><td>${escapeHtml(value)}</td></tr>`)
    .join("");
  const body = escapeHtml(message.message).replaceAll("\n", "<br>");
  return `<table style="font-family:sans-serif;font-size:14px">${rows}</table><p style="font-family:sans-serif;font-size:14px;line-height:1.6">${body}</p>`;
}

/** Sends a website enquiry to the team inbox with the sender as the reply-to address. */
export async function sendEnquiry(config: EmailConfig, message: ContactMessage): Promise<boolean> {
  const resend = new Resend(config.apiKey);
  const { error } = await resend.emails.send({
    from: config.from,
    to: config.to,
    replyTo: message.email,
    subject: `New enquiry: ${message.service} from ${message.name}`,
    text: renderText(message),
    html: renderHtml(message),
  });
  if (error) console.error("Contact email failed:", error.name, error.message);
  return !error;
}
