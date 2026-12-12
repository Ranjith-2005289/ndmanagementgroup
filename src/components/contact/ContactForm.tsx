"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import {
  FIELD_ORDER,
  HONEYPOT_FIELD,
  LIMITS,
  serviceOptions,
  validateEnquiry,
  validateField,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryInput,
} from "@/lib/contact";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/ButtonLink";

type Status = { kind: "idle" } | { kind: "submitting" } | { kind: "success" } | { kind: "error"; message: string };

const labels: Record<EnquiryField, string> = {
  fullName: "Full name",
  companyName: "Company name",
  email: "Email address",
  phone: "Phone number",
  service: "Service required",
  message: "Message",
};

const inputClass = (invalid: boolean) =>
  `mt-2 block w-full rounded-md border bg-white px-4 py-3 text-[0.975rem] text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] focus:outline-none focus:ring-4 ${
    invalid ? "border-danger focus:border-danger focus:ring-danger/15" : "border-line-strong focus:border-blue-600 focus:ring-blue-600/15"
  }`;

export function ContactForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("service");
  const initialService = serviceOptions.some((option) => option.value === preselected) ? preselected! : "";

  const [values, setValues] = useState<EnquiryInput>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    service: initialService,
    message: "",
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [startedAt] = useState(() => Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  // Blocks a second request before React has re-rendered the disabled button.
  const inFlight = useRef(false);

  const update = (field: EnquiryField, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (touched[field]) setErrors((e) => ({ ...e, [field]: validateField(field, value) }));
  };
  const blur = (field: EnquiryField) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validateField(field, values[field]) }));
  };

  const focusFirstError = (errs: EnquiryErrors) => {
    const first = FIELD_ORDER.find((field) => errs[field]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const result = validateEnquiry(values);
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
    if (!result.ok) {
      setErrors(result.errors);
      focusFirstError(result.errors);
      return;
    }
    setErrors({});
    inFlight.current = true;
    setStatus({ kind: "submitting" });
    const honeypot = new FormData(event.currentTarget).get(HONEYPOT_FIELD) ?? "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, [HONEYPOT_FIELD]: honeypot, startedAt }),
      });
      const body = (await response.json().catch(() => null)) as
        | { ok: boolean; error?: string; fieldErrors?: EnquiryErrors }
        | null;
      if (response.ok && body?.ok) {
        setStatus({ kind: "success" });
        setValues({ fullName: "", companyName: "", email: "", phone: "", service: "", message: "" });
        setTouched({});
      } else {
        if (body?.fieldErrors) {
          setErrors(body.fieldErrors);
          focusFirstError(body.fieldErrors);
        }
        setStatus({ kind: "error", message: body?.error ?? "Something went wrong while sending your enquiry." });
      }
    } catch {
      setStatus({ kind: "error", message: "We could not reach the server. Please check your connection." });
    } finally {
      inFlight.current = false;
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const field = (name: EnquiryField, props: { type?: string; autoComplete?: string; required?: boolean; placeholder?: string; inputMode?: "tel" | "email" | "text" }) => {
    const error = touched[name] ? errors[name] : undefined;
    return (
      <div>
        <label htmlFor={name} className="font-display text-sm font-semibold text-navy-900">
          {labels[name]}
          {props.required ? <span className="text-accent-700"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
        </label>
        <input
          id={name}
          name={name}
          type={props.type ?? "text"}
          autoComplete={props.autoComplete}
          inputMode={props.inputMode}
          placeholder={props.placeholder}
          maxLength={LIMITS[name as keyof typeof LIMITS]}
          value={values[name]}
          onChange={(e) => update(name, e.target.value)}
          onBlur={() => blur(name)}
          aria-required={props.required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={inputClass(Boolean(error))}
        />
        {error && <FieldError id={`${name}-error`} message={error} />}
      </div>
    );
  };

  const serviceError = touched.service ? errors.service : undefined;
  const messageError = touched.message ? errors.message : undefined;

  if (status.kind === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="card p-10 text-center focus:outline-none">
        <span className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-success/10 text-success">
          <Icon name="check" size={32} />
        </span>
        <h2 className="mt-6 text-h3 text-[1.6rem]!">Thank you for contacting ND MANAGEMENT.</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Your enquiry has been submitted successfully. Our team will get back to you shortly.
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          For anything urgent, call us on{" "}
          <a href={`tel:${siteConfig.contact.phoneE164}`} className="whitespace-nowrap font-semibold text-blue-600">
            {siteConfig.contact.phoneDisplay}
          </a>
          .
        </p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className={`${buttonClass("outline")} mt-8`}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="card p-7 sm:p-10" aria-labelledby="form-title">
      <h2 id="form-title" className="text-[1.6rem]">Send us an enquiry</h2>
      <p className="mt-2 text-[0.95rem] text-muted">
        Fields marked <span className="text-accent-700">*</span> are required.
      </p>

      {status.kind === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-6 flex gap-3 rounded-md border border-danger/30 bg-danger/5 p-4 text-sm text-danger focus:outline-none">
          <Icon name="alert" size={20} className="mt-0.5 shrink-0" />
          <p>
            {status.message} You can also reach us directly at{" "}
            <a className="font-semibold underline" href={`tel:${siteConfig.contact.phoneE164}`}>{siteConfig.contact.phoneDisplay}</a> or{" "}
            <a className="font-semibold underline" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
          </p>
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {field("fullName", { autoComplete: "name", required: true })}
        {field("companyName", { autoComplete: "organization" })}
        {field("email", { type: "email", autoComplete: "email", required: true, inputMode: "email" })}
        {field("phone", { type: "tel", autoComplete: "tel", required: true, inputMode: "tel", placeholder: "+91" })}

        <div className="sm:col-span-2">
          <label htmlFor="service" className="font-display text-sm font-semibold text-navy-900">
            {labels.service}<span className="text-accent-700"> *</span>
          </label>
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            onBlur={() => blur("service")}
            aria-required
            aria-invalid={Boolean(serviceError)}
            aria-describedby={serviceError ? "service-error" : undefined}
            className={`${inputClass(Boolean(serviceError))} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='20'%20height='20'%20fill='none'%20stroke='%2364748B'%20stroke-width='1.8'%3E%3Cpath%20d='m5%208%205%205%205-5'/%3E%3C/svg%3E")] bg-[position:right_1rem_center] bg-no-repeat pr-11`}
          >
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          {serviceError && <FieldError id="service-error" message={serviceError} />}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="font-display text-sm font-semibold text-navy-900">
            {labels.message}<span className="text-accent-700"> *</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            maxLength={LIMITS.message}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => blur("message")}
            placeholder="Tell us about the roles, numbers, locations or products you need."
            aria-required
            aria-invalid={Boolean(messageError)}
            aria-describedby={`message-count${messageError ? " message-error" : ""}`}
            className={`${inputClass(Boolean(messageError))} resize-y`}
          />
          <div className="mt-1.5 flex justify-between gap-4">
            {messageError ? <FieldError id="message-error" message={messageError} /> : <span />}
            <span id="message-count" className="shrink-0 text-xs text-muted">
              {values.message.length} / {LIMITS.message}
            </span>
          </div>
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <button
        type="submit"
        disabled={status.kind === "submitting"}
        aria-busy={status.kind === "submitting"}
        className={`${buttonClass("primary", "lg")} mt-8 w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto`}
      >
        {status.kind === "submitting" ? (
          <>
            <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" />
            Sending…
          </>
        ) : (
          <>
            Send enquiry
            <Icon name="arrowRight" size={18} />
          </>
        )}
      </button>
      <p className="mt-4 text-xs text-muted">
        We use your details only to respond to this enquiry.
      </p>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm text-danger">
      <Icon name="alert" size={16} className="mt-0.5 shrink-0" />
      {message}
    </p>
  );
}
