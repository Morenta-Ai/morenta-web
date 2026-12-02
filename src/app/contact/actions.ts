"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { site } from "@/content/site";
import { readEmailConfig, sendEnquiry } from "@/lib/contact/email";
import { allowRequest } from "@/lib/contact/rate-limit";
import { contactSchema, type ContactField, type ContactState } from "@/lib/contact/schema";

const HONEYPOT_FIELD = "website";

const fallbackMessage = `Something went wrong on our side. Please email us at ${site.email}.`;

/** Returns the caller's IP address as reported by the hosting proxy. */
async function clientAddress(): Promise<string> {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

/** Returns the submitted text fields so the form can be refilled after an error. */
function submittedValues(formData: FormData): Partial<Record<ContactField, string>> {
  const fields: ContactField[] = ["name", "email", "company", "service", "timeline", "message"];
  return Object.fromEntries(fields.map((field) => [field, String(formData.get(field) ?? "")]));
}

export async function submitContact(_previous: ContactState, formData: FormData): Promise<ContactState> {
  if (formData.get(HONEYPOT_FIELD)) return { status: "sent" };

  const values = submittedValues(formData);
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  if (!allowRequest(await clientAddress())) {
    return { status: "error", message: "Too many messages from your connection. Please try again later.", values };
  }

  const config = readEmailConfig();
  if (!config) {
    console.error("Contact form is not configured: set RESEND_API_KEY, CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL.");
    return { status: "error", message: fallbackMessage, values };
  }

  const sent = await sendEnquiry(config, parsed.data);
  return sent ? { status: "sent" } : { status: "error", message: fallbackMessage, values };
}
