"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";
import { buildWhatsAppUrl, siteData } from "@/Constants/data";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  area: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

interface SubmissionSuccess {
  reference: string;
  whatsappUrl: string;
  service: string;
  area: string;
}

interface ContactFormProps {
  heading?: string;
  description?: string;
  defaultService?: string;
  idPrefix?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({
  heading,
  description,
  defaultService = "",
  idPrefix = "enquiry",
}: ContactFormProps) {
  const validInitialService = siteData.contact.form.serviceOptions.includes(
    defaultService
  )
    ? defaultService
    : "";

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    service: validInitialService,
    area: siteData.contact.form.fields.area.options[0],
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (
      serviceParam &&
      siteData.contact.form.serviceOptions.includes(serviceParam)
    ) {
      const frame = window.requestAnimationFrame(() => {
        setForm((prev) => ({ ...prev, service: serviceParam }));
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  const f = siteData.contact.form.fields;

  const validateClient = (values: FormState): FormErrors => {
    const next: FormErrors = {};

    if (!values.name.trim()) {
      next.name = f.name.errorRequired;
    }

    const digits = values.phone.replace(/\D/g, "");
    if (!values.phone.trim()) {
      next.phone = f.phone.errorRequired;
    } else if (digits.length < 7) {
      next.phone = f.phone.errorInvalid;
    }

    if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) {
      next.email = f.email.errorInvalid;
    }

    if (!values.service.trim()) {
      next.service = f.service.errorRequired;
    }

    if (!values.message.trim()) {
      next.message = f.message.errorRequired;
    } else if (values.message.trim().length < 10) {
      next.message = f.message.errorShort;
    }

    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== "area" && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setServerError(null);

    const validation = validateClient(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        reference?: string;
        whatsappUrl?: string;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok || !payload.ok || !payload.reference) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setServerError(
          payload.error || siteData.contact.form.errorBannerFallback
        );
        return;
      }

      const fallbackSummary = [
        `Hello ${siteData.company.name} (Ref: ${payload.reference})`,
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
        form.email ? `Email: ${form.email}` : null,
        `Service: ${form.service}`,
        `Area: ${form.area}`,
        `Enquiry: ${form.message}`,
      ]
        .filter(Boolean)
        .join("\n");

      setSuccess({
        reference: payload.reference,
        whatsappUrl: payload.whatsappUrl || buildWhatsAppUrl(fallbackSummary),
        service: form.service,
        area: form.area,
      });
    } catch {
      setServerError(siteData.contact.form.errorBannerFallback);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: "",
      phone: "",
      email: "",
      service: validInitialService,
      area: siteData.contact.form.fields.area.options[0],
      message: "",
    });
    setErrors({});
    setServerError(null);
    setSuccess(null);
  };

  if (success) {
    return (
      <div className="bg-surface-container-lowest border border-success/40 rounded-lg p-6 sm:p-8 shadow-sm flex flex-col gap-5">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-7 h-7 text-success shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <h2 className="font-headline text-xl font-bold text-on-surface">
              {siteData.contact.form.successTitle}
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {siteData.contact.form.successMessage}
            </p>
          </div>
        </div>

        <div className="rounded-md bg-surface-container-low border border-outline-variant p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div>
            <span className="text-on-surface-variant font-medium">
              {siteData.contact.form.referenceLabel}:{" "}
            </span>
            <span className="font-mono font-bold text-primary">
              {success.reference}
            </span>
          </div>
          <span className="text-xs font-semibold text-on-surface-variant">
            {success.service} • {success.area}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={success.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-success text-white font-semibold text-sm px-5 py-3 rounded-md transition-colors duration-150"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{siteData.contact.form.whatsappFollowUpLabel}</span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 border border-outline-variant hover:border-primary text-on-surface font-semibold text-sm px-5 py-3 rounded-md transition-colors duration-150 cursor-pointer"
          >
            {siteData.contact.form.resetLabel}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 sm:p-8 shadow-sm flex flex-col gap-5"
    >
      <div className="flex flex-col gap-1 border-b border-outline-variant/70 pb-4">
        <h2 className="font-headline text-xl font-bold text-on-surface">
          {heading ?? siteData.contact.form.heading}
        </h2>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          {description ?? siteData.contact.form.description}
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-md bg-red-50 border border-error/40 px-4 py-3 flex items-start gap-2.5 text-sm text-error"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-bold">
              {siteData.contact.form.errorBannerTitle}
            </p>
            <p className="text-xs mt-0.5">{serverError}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${idPrefix}-name`}
            className="text-xs font-semibold text-on-surface"
          >
            {f.name.label} <span className="text-error">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            value={form.name}
            placeholder={f.name.placeholder}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className={cn(
              "w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-brand-red/25 focus:border-brand-red transition-colors",
              errors.name ? "border-error" : "border-outline-variant"
            )}
          />
          {errors.name && (
            <p className="text-xs font-medium text-error">{errors.name}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${idPrefix}-phone`}
            className="text-xs font-semibold text-on-surface"
          >
            {f.phone.label} <span className="text-error">*</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            autoComplete="tel"
            value={form.phone}
            placeholder={f.phone.placeholder}
            onChange={(e) => handleChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={cn(
              "w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-brand-red/25 focus:border-brand-red transition-colors",
              errors.phone ? "border-error" : "border-outline-variant"
            )}
          />
          {errors.phone && (
            <p className="text-xs font-medium text-error">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${idPrefix}-email`}
            className="text-xs font-semibold text-on-surface"
          >
            {f.email.label}{" "}
            <span className="font-normal text-on-surface-variant">
              {f.email.optionalTag}
            </span>
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            value={form.email}
            placeholder={f.email.placeholder}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={cn(
              "w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-brand-red/25 focus:border-brand-red transition-colors",
              errors.email ? "border-error" : "border-outline-variant"
            )}
          />
          {errors.email && (
            <p className="text-xs font-medium text-error">{errors.email}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${idPrefix}-area`}
            className="text-xs font-semibold text-on-surface"
          >
            {f.area.label}
          </label>
          <select
            id={`${idPrefix}-area`}
            value={form.area}
            onChange={(e) => handleChange("area", e.target.value)}
            className="w-full rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-brand-red/25 focus:border-brand-red transition-colors"
          >
            {f.area.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${idPrefix}-service`}
          className="text-xs font-semibold text-on-surface"
        >
          {f.service.label} <span className="text-error">*</span>
        </label>
        <select
          id={`${idPrefix}-service`}
          value={form.service}
          onChange={(e) => handleChange("service", e.target.value)}
          aria-invalid={Boolean(errors.service)}
          className={cn(
            "w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-brand-red/25 focus:border-brand-red transition-colors",
            errors.service ? "border-error" : "border-outline-variant"
          )}
        >
          <option value="">{f.service.placeholder}</option>
          {siteData.contact.form.serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="text-xs font-medium text-error">{errors.service}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${idPrefix}-message`}
          className="text-xs font-semibold text-on-surface"
        >
          {f.message.label} <span className="text-error">*</span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={5}
          value={form.message}
          placeholder={f.message.placeholder}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className={cn(
            "w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-brand-red/25 focus:border-brand-red transition-colors resize-y",
            errors.message ? "border-error" : "border-outline-variant"
          )}
        />
        {errors.message && (
          <p className="text-xs font-medium text-error">{errors.message}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-xs text-on-surface-variant leading-relaxed max-w-md">
          {siteData.contact.form.privacyNote}
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-primary disabled:opacity-65 disabled:cursor-not-allowed text-white font-semibold text-sm px-6 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98] shrink-0 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>{siteData.contact.form.submittingLabel}</span>
            </>
          ) : (
            <>
              <Send
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
              <span>{siteData.contact.form.submitLabel}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
