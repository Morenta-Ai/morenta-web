"use client";

import Link from "next/link";
import { useActionState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { submitContact } from "@/app/contact/actions";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { serviceOptions, timelineOptions } from "@/lib/contact/options";
import type { ContactField, ContactState } from "@/lib/contact/schema";
import { cx } from "@/lib/cx";

const initialState: ContactState = { status: "idle" };

const controlClasses =
  "w-full rounded-lg border bg-canvas px-4 text-[0.95rem] text-fg placeholder:text-fg-subtle transition-colors focus:border-fg focus:outline-none";

type FieldProps = {
  name: ContactField;
  label: string;
  state: ContactState;
  optional?: boolean;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => ReactNode;
};

function Field({ name, label, state, optional = false, children }: FieldProps) {
  const error = state.status === "error" ? state.fieldErrors?.[name]?.[0] : undefined;
  const id = `contact-${name}`;
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="flex justify-between text-sm font-medium text-fg">
        {label}
        {optional && <span className="font-normal text-fg-subtle">Optional</span>}
      </label>
      <div className="mt-2">
        {children({
          id,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? errorId : undefined,
          className: cx(controlClasses, error ? "border-danger" : "border-line-strong"),
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 font-medium text-on-accent transition-colors hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? "Sending" : "Send message"}
      {!pending && <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />}
    </button>
  );
}

function SentMessage() {
  return (
    <div role="status" className="py-10">
      <h2 className="text-3xl font-semibold tracking-tight">Thank you. Your message is with us.</h2>
      <p className="mt-4 max-w-lg leading-relaxed text-fg-muted">
        We read every enquiry and reply within one working day. If it is urgent, reply to our email and mention it.
      </p>
    </div>
  );
}

export default function ContactForm() {
  const [state, formAction] = useActionState(submitContact, initialState);

  if (state.status === "sent") return <SentMessage />;

  const values = state.status === "error" ? state.values : undefined;

  return (
    <form action={formAction} noValidate className="grid gap-6">
      {state.status === "error" && (
        <p role="alert" className="rounded-md border border-danger/40 bg-danger/5 px-4 py-3 text-sm text-danger">
          {state.message}
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Your name" state={state}>
          {(props) => <input {...props} name="name" autoComplete="name" defaultValue={values?.name} className={cx(props.className, "h-12")} />}
        </Field>
        <Field name="email" label="Email" state={state}>
          {(props) => (
            <input {...props} name="email" type="email" autoComplete="email" defaultValue={values?.email} className={cx(props.className, "h-12")} />
          )}
        </Field>
      </div>

      <Field name="company" label="Company" state={state} optional>
        {(props) => (
          <input {...props} name="company" autoComplete="organization" defaultValue={values?.company} className={cx(props.className, "h-12")} />
        )}
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="service" label="What do you need?" state={state}>
          {(props) => (
            <select {...props} name="service" defaultValue={values?.service ?? ""} className={cx(props.className, "h-12")}>
              <option value="" disabled>
                Choose a service
              </option>
              {serviceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          )}
        </Field>
        <Field name="timeline" label="When do you want to start?" state={state}>
          {(props) => (
            <select {...props} name="timeline" defaultValue={values?.timeline ?? ""} className={cx(props.className, "h-12")}>
              <option value="" disabled>
                Choose a timeline
              </option>
              {timelineOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <Field name="message" label="About the project" state={state}>
        {(props) => (
          <textarea
            {...props}
            name="message"
            rows={6}
            placeholder="What are you building, who is it for, and what does success look like?"
            defaultValue={values?.message}
            className={cx(props.className, "resize-y py-3")}
          />
        )}
      </Field>

      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-sm leading-relaxed text-fg-subtle">
          We only use these details to reply to you. See our{" "}
          <Link href="/privacy" className="underline underline-offset-4 hover:text-fg">
            privacy notice
          </Link>
          .
        </p>
        <SubmitButton />
      </div>
    </form>
  );
}
