"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Edit3,
  Loader2,
  Mail,
  Phone,
  RotateCcw,
  Save,
  X,
} from "lucide-react";
import { siteData } from "@/Constants/data";
import {
  formatBookingDate,
  validateAllBookingFields,
} from "@/lib/booking";
import { cn } from "@/lib/utils";
import type {
  BookingChannel,
  BookingConfirmation,
  BookingDetails,
  BookingFieldKey,
} from "@/types";

interface BookingSummaryPanelProps {
  details: BookingDetails;
  confirmation: BookingConfirmation | null;
  channel: BookingChannel;
  onSaveDetails: (updated: BookingDetails) => void;
  onConfirmed: (confirmation: BookingConfirmation) => void;
  onStartNew: () => void;
  onClose?: () => void;
  compact?: boolean;
}

export default function BookingSummaryPanel({
  details,
  confirmation,
  channel,
  onSaveDetails,
  onConfirmed,
  onStartNew,
  onClose,
  compact = false,
}: BookingSummaryPanelProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<BookingDetails>(details);
  const [errors, setErrors] = useState<Partial<Record<BookingFieldKey, string>>>(
    {}
  );
  const [confirmedChecked, setConfirmedChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const cfg = siteData.aiAssistant.booking;

  const handleOpenEdit = () => {
    setDraft(details);
    setErrors({});
    setSubmitError(null);
    setEditing(true);
  };

  const handleFieldChange = (field: BookingFieldKey, value: string) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateAllBookingFields(draft);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    onSaveDetails(draft);
    setEditing(false);
    setSubmitError(null);
  };

  const handleSubmit = async () => {
    setSubmitError(null);

    const validation = validateAllBookingFields(details);
    if (Object.keys(validation).length > 0) {
      setDraft(details);
      setErrors(validation);
      setEditing(true);
      setSubmitError(cfg.validationSummaryError);
      return;
    }

    if (!confirmedChecked) {
      setSubmitError(cfg.confirmationRequiredError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/booking/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel,
          confirmed: true,
          details,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        reference?: string;
        channel?: BookingChannel;
        submittedAt?: string;
        details?: BookingDetails;
        teamEmailSent?: boolean;
        customerEmailSent?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<BookingFieldKey, string>>;
      };

      if (!response.ok || !data.ok || !data.reference) {
        if (data.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setDraft(details);
          setErrors(data.fieldErrors);
          setEditing(true);
        }
        setSubmitError(data.error ?? cfg.submitErrorFallback);
        return;
      }

      onConfirmed({
        reference: data.reference,
        channel: data.channel ?? channel,
        submittedAt: data.submittedAt ?? "",
        details: data.details ?? details,
        teamEmailSent: Boolean(data.teamEmailSent),
        customerEmailSent: Boolean(data.customerEmailSent),
      });
    } catch {
      setSubmitError(cfg.submitErrorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className={cn("space-y-3", compact ? "text-xs" : "text-sm")}>
        <div className="rounded-lg border border-success/35 bg-green-50 p-4 space-y-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="w-5 h-5 text-success shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-headline font-bold text-on-surface text-sm">
                  {cfg.confirmedTitle}
                </h3>
                <span className="inline-flex items-center rounded bg-amber-100 border border-amber-300 px-2 py-0.5 text-[10px] font-bold tracking-wide text-amber-900 uppercase">
                  {cfg.confirmedBadge}
                </span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {cfg.confirmedDescription}
              </p>
              <p className="text-[11px] font-semibold text-success flex items-center gap-1.5 pt-0.5">
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{cfg.emailsSentSummary}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-success/20 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-on-surface-variant font-medium">
                {cfg.referenceLabel}:
              </span>
              <span className="font-mono font-bold text-primary bg-white border border-outline-variant rounded px-2 py-0.5">
                {confirmation.reference}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-on-surface-variant">
              {cfg.channelLabels[confirmation.channel]}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href={siteData.contact.phones[0].href}
              className="inline-flex items-center gap-1.5 rounded-md border border-outline-variant bg-white hover:bg-surface-container-low text-on-surface px-3 py-1.5 text-xs font-semibold transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
              <span>{siteData.contact.phones[0].display}</span>
            </a>

            <button
              type="button"
              onClick={onStartNew}
              className="inline-flex items-center gap-1.5 rounded-md border border-outline-variant bg-white hover:bg-surface-container-low text-on-surface px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{cfg.startNewLabel}</span>
            </button>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1 rounded-md bg-brand-red hover:bg-primary text-white px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ml-auto"
              >
                {cfg.closeLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (editing) {
    return (
      <form
        onSubmit={handleSave}
        noValidate
        className="rounded-lg border border-outline-variant bg-surface-container-lowest p-3.5 space-y-3 shadow-sm"
      >
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant/70">
          <h3 className="font-headline font-bold text-sm text-on-surface">
            {cfg.editModeTitle}
          </h3>
          <button
            type="button"
            onClick={() => setEditing(false)}
            aria-label={cfg.cancelEditLabel}
            className="p-1 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-md border border-error/40 bg-red-50 px-3 py-2 text-[11px] text-error"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{submitError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-2.5">
          {cfg.fieldOrder.map((step) => {
            const error = errors[step.key];
            const inputId = `edit-${channel}-${step.key}`;
            const baseClass = cn(
              "w-full rounded-md border bg-white px-2.5 py-2 text-xs text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red",
              error ? "border-error" : "border-outline-variant"
            );
            const currentVal = draft[step.key];
            const selectOptions =
              step.inputType === "service"
                ? siteData.contact.form.serviceOptions
                : step.options ?? [];
            const hasCustomSelectVal =
              (step.inputType === "service" || step.inputType === "select") &&
              Boolean(currentVal) &&
              !selectOptions.includes(currentVal);

            return (
              <div key={step.key} className="space-y-1">
                <label
                  htmlFor={inputId}
                  className="block text-[11px] font-semibold text-on-surface"
                >
                  {step.label}
                </label>

                {step.inputType === "service" || step.inputType === "select" ? (
                  <select
                    id={inputId}
                    value={currentVal}
                    onChange={(e) => handleFieldChange(step.key, e.target.value)}
                    className={baseClass}
                  >
                    <option value="">{step.placeholder}</option>
                    {hasCustomSelectVal && (
                      <option value={currentVal}>{currentVal}</option>
                    )}
                    {selectOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : step.inputType === "textarea" ? (
                  <textarea
                    id={inputId}
                    rows={3}
                    value={currentVal}
                    placeholder={step.placeholder}
                    onChange={(e) => handleFieldChange(step.key, e.target.value)}
                    className={cn(baseClass, "resize-none")}
                  />
                ) : (
                  <input
                    id={inputId}
                    type={step.inputType}
                    value={currentVal}
                    placeholder={step.placeholder}
                    onChange={(e) => handleFieldChange(step.key, e.target.value)}
                    className={baseClass}
                  />
                )}

                {error && (
                  <p className="text-[11px] font-medium text-error">{error}</p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-outline-variant/70">
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="rounded-md border border-outline-variant bg-white hover:bg-surface-container-low px-3 py-1.5 text-xs font-semibold text-on-surface transition-colors cursor-pointer"
          >
            {cfg.cancelEditLabel}
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-md bg-brand-red hover:bg-primary px-3.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{cfg.saveEditLabel}</span>
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="rounded-lg border border-outline-variant bg-surface-container-lowest overflow-hidden shadow-sm">
      <div className="bg-brand-charcoal text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
        <div>
          <h3 className="font-headline font-bold text-sm leading-tight">
            {cfg.summaryTitle}
          </h3>
          <p className="text-[11px] text-inverse-on-surface/80 mt-0.5">
            {cfg.summarySubtitle}
          </p>
        </div>
        <span className="shrink-0 rounded bg-brand-red/85 border border-white/25 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wide">
          {cfg.channelLabels[channel]}
        </span>
      </div>

      <div className="bg-amber-50 border-b border-amber-200 px-3.5 py-2 flex items-start gap-2 text-[11px] text-amber-900">
        <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
        <span className="leading-snug font-medium">{cfg.pendingNotice}</span>
      </div>

      <dl className="divide-y divide-outline-variant/60 text-xs">
        {cfg.fieldOrder.map((step) => {
          const val = details[step.key];
          const displayVal =
            step.key === "preferredDate" ? formatBookingDate(val) : val;
          return (
            <div
              key={step.key}
              className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-0.5 sm:gap-2 px-3.5 py-2"
            >
              <dt className="font-semibold text-on-surface-variant">
                {step.label}
              </dt>
              <dd className="text-on-surface font-medium break-words">
                {displayVal || (
                  <span className="text-error italic">{step.errorRequired}</span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="bg-surface-container-low px-3.5 py-3 border-t border-outline-variant/70 space-y-2.5">
        <label className="flex items-start gap-2 text-[11px] text-on-surface leading-snug cursor-pointer">
          <input
            type="checkbox"
            checked={confirmedChecked}
            onChange={(e) => {
              setConfirmedChecked(e.target.checked);
              if (e.target.checked && submitError === cfg.confirmationRequiredError) {
                setSubmitError(null);
              }
            }}
            className="mt-0.5 rounded border-outline-variant accent-brand-red shrink-0"
          />
          <span>{cfg.confirmationCheckboxLabel}</span>
        </label>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-md border border-error/40 bg-red-50 px-3 py-2 text-[11px] text-error leading-snug"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">{cfg.submitErrorTitle}</p>
              <p>{submitError}</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmit}
            className="flex-1 min-w-[170px] inline-flex items-center justify-center gap-1.5 rounded-md bg-brand-red hover:bg-primary disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-xs px-3.5 py-2.5 transition-colors cursor-pointer"
          >
            {submitting ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {submitting ? cfg.submittingButtonLabel : cfg.confirmButtonLabel}
            </span>
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={handleOpenEdit}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-outline-variant bg-white hover:bg-surface-container disabled:opacity-50 text-on-surface font-semibold text-xs px-3 py-2.5 transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{cfg.editButtonLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
