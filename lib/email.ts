import { Resend } from "resend";
import { siteData } from "@/Constants/data";
import { escapeHtml, formatBookingDate } from "@/lib/booking";
import type { BookingChannel, BookingDetails } from "@/types";

export class EmailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigError";
  }
}

export class EmailDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailDeliveryError";
  }
}

interface SendBookingEmailsParams {
  reference: string;
  channel: BookingChannel;
  submittedAt: string;
  details: BookingDetails;
}

export interface SendBookingEmailsResult {
  teamEmailSent: boolean;
  customerEmailSent: boolean;
}

function getEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
  const notificationEmail = process.env.ROOFCARE_NOTIFICATION_EMAIL?.trim();

  const missing: string[] = [];
  if (!apiKey) missing.push("RESEND_API_KEY");
  if (!fromEmail) missing.push("RESEND_FROM_EMAIL");
  if (!notificationEmail) missing.push("ROOFCARE_NOTIFICATION_EMAIL");

  if (missing.length > 0) {
    throw new EmailConfigError(
      `Email delivery is not configured on the server yet (missing ${missing.join(", ")}). Please configure these in Settings > Secrets, or call Roofcare directly on ${siteData.contact.phones[0].display}.`
    );
  }

  return {
    apiKey: apiKey as string,
    fromEmail: fromEmail as string,
    notificationEmail: notificationEmail as string,
  };
}

function buildRows(
  details: BookingDetails,
  reference: string,
  channelLabel: string,
  submittedAt: string
): Array<{ label: string; value: string }> {
  const tpl = siteData.aiAssistant.booking.emailTemplates;
  return [
    { label: tpl.referenceLabel, value: reference },
    { label: "Status", value: tpl.statusValue },
    { label: tpl.channelLabel, value: channelLabel },
    { label: tpl.submittedLabel, value: submittedAt },
    { label: "Full Name", value: details.name },
    { label: "Phone Number", value: details.phone },
    { label: "Email Address", value: details.email },
    { label: "Property Address", value: details.address },
    { label: "Postcode", value: details.postcode },
    { label: "Required Roofing Service", value: details.service },
    { label: "Property Type", value: details.propertyType },
    { label: "Urgency", value: details.urgency },
    {
      label: "Preferred Inspection Date",
      value: formatBookingDate(details.preferredDate),
    },
    { label: "Preferred Inspection Time", value: details.preferredTime },
    { label: "Problem Description", value: details.problemDescription },
  ];
}

function renderHtmlEmail(options: {
  heading: string;
  intro: string;
  rows: Array<{ label: string; value: string }>;
  highlightNote?: string;
  showDirectLines?: boolean;
  footer: string;
}): string {
  const rowsHtml = options.rows
    .map(
      (row) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#334155;font-size:13px;vertical-align:top;width:210px;background:#f8fafc;">
            ${escapeHtml(row.label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#181c20;font-size:13px;vertical-align:top;white-space:pre-line;">
            ${escapeHtml(row.value)}
          </td>
        </tr>`
    )
    .join("");

  const highlightHtml = options.highlightNote
    ? `<div style="margin:18px 0;padding:12px 16px;background:#fffbeb;border:1px solid #fcd34d;border-radius:6px;color:#78350f;font-size:13px;line-height:1.5;">
        ${escapeHtml(options.highlightNote)}
      </div>`
    : "";

  const directLinesHtml = options.showDirectLines
    ? `<div style="margin:20px 0 0;padding:14px 16px;background:#f1f4f9;border-radius:6px;font-size:13px;color:#181c20;">
        <div style="font-weight:700;margin-bottom:6px;">${escapeHtml(siteData.aiAssistant.booking.emailTemplates.customerDirectLinesHeading)}</div>
        ${siteData.contact.phones
          .map(
            (phone) =>
              `<div style="margin:3px 0;"><strong>${escapeHtml(phone.area)}:</strong> ${escapeHtml(phone.display)}</div>`
          )
          .join("")}
      </div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${escapeHtml(options.heading)}</title>
  </head>
  <body style="margin:0;padding:24px;background:#f1f4f9;font-family:Inter,Arial,sans-serif;color:#181c20;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #cbd5e1;">
      <tr>
        <td style="background:#181c20;padding:22px 24px;border-bottom:4px solid #c8102e;">
          <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#fca5a5;font-weight:700;">
            ${escapeHtml(siteData.company.name)}
          </div>
          <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;color:#ffffff;font-weight:700;">
            ${escapeHtml(options.heading)}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:22px 24px;">
          <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#334155;">
            ${escapeHtml(options.intro)}
          </p>
          ${highlightHtml}
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e2e8f0;border-radius:6px;overflow:hidden;border-collapse:collapse;">
            ${rowsHtml}
          </table>
          ${directLinesHtml}
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;line-height:1.5;color:#64748b;">
          ${escapeHtml(options.footer)}
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function renderPlainTextEmail(options: {
  heading: string;
  intro: string;
  rows: Array<{ label: string; value: string }>;
  highlightNote?: string;
  showDirectLines?: boolean;
  footer: string;
}): string {
  const lines = [
    siteData.company.name,
    options.heading,
    "",
    options.intro,
  ];
  if (options.highlightNote) {
    lines.push("", options.highlightNote);
  }
  lines.push("");
  for (const row of options.rows) {
    lines.push(`${row.label}: ${row.value}`);
  }
  if (options.showDirectLines) {
    lines.push("", siteData.aiAssistant.booking.emailTemplates.customerDirectLinesHeading);
    for (const phone of siteData.contact.phones) {
      lines.push(`- ${phone.area}: ${phone.display}`);
    }
  }
  lines.push("", options.footer);
  return lines.join("\n");
}

export async function sendBookingEmails({
  reference,
  channel,
  submittedAt,
  details,
}: SendBookingEmailsParams): Promise<SendBookingEmailsResult> {
  const { apiKey, fromEmail, notificationEmail } = getEmailConfig();
  const resend = new Resend(apiKey);
  const tpl = siteData.aiAssistant.booking.emailTemplates;
  const channelLabel = siteData.aiAssistant.booking.channelLabels[channel];

  const rows = buildRows(details, reference, channelLabel, submittedAt);

  const teamSubject = tpl.teamSubjectTemplate
    .replace("{channel}", channelLabel)
    .replace("{service}", details.service)
    .replace("{postcode}", details.postcode)
    .replace("{reference}", reference);

  const customerSubject = tpl.customerSubjectTemplate.replace(
    "{reference}",
    reference
  );

  const teamSend = await resend.emails.send({
    from: fromEmail,
    to: [notificationEmail],
    replyTo: details.email,
    subject: teamSubject,
    html: renderHtmlEmail({
      heading: tpl.teamHeading,
      intro: tpl.teamIntro,
      rows,
      footer: tpl.teamFooter,
    }),
    text: renderPlainTextEmail({
      heading: tpl.teamHeading,
      intro: tpl.teamIntro,
      rows,
      footer: tpl.teamFooter,
    }),
  });

  if (teamSend.error) {
    throw new EmailDeliveryError(
      `Failed to send booking notification to Roofcare: ${teamSend.error.message}`
    );
  }

  const customerSend = await resend.emails.send({
    from: fromEmail,
    to: [details.email],
    replyTo: notificationEmail,
    subject: customerSubject,
    html: renderHtmlEmail({
      heading: tpl.customerHeading,
      intro: tpl.customerIntro,
      highlightNote: tpl.customerPendingNote,
      rows,
      showDirectLines: true,
      footer: tpl.customerFooter,
    }),
    text: renderPlainTextEmail({
      heading: tpl.customerHeading,
      intro: tpl.customerIntro,
      highlightNote: tpl.customerPendingNote,
      rows,
      showDirectLines: true,
      footer: tpl.customerFooter,
    }),
  });

  if (customerSend.error) {
    throw new EmailDeliveryError(
      `Roofcare received your booking request (ref ${reference}), but the confirmation email to ${details.email} failed: ${customerSend.error.message}`
    );
  }

  return {
    teamEmailSent: true,
    customerEmailSent: true,
  };
}
