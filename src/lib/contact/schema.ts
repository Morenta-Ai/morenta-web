import { z } from "zod";
import { serviceOptions, timelineOptions } from "./options";

/** Returns a string field that must match one of the given options. */
function oneOf(options: string[], message: string) {
  return z.string().refine((value) => options.includes(value), message);
}

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "That name is too long."),
  email: z.email("Please enter a valid email address.").max(200),
  company: z.string().trim().max(120, "That company name is too long.").default(""),
  service: oneOf(serviceOptions, "Please choose a service."),
  timeline: oneOf(timelineOptions, "Please choose a timeline."),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more, at least 20 characters.")
    .max(5000, "Please keep the message under 5,000 characters."),
});

export type ContactMessage = z.infer<typeof contactSchema>;

export type ContactField = keyof ContactMessage;

export type ContactState =
  | { status: "idle" }
  | { status: "sent" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<ContactField, string[]>>;
      values?: Partial<Record<ContactField, string>>;
    };
