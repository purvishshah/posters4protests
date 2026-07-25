import { Resend } from "resend";

export const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "pmshah707@gmail.com";
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? "Posters4Protests <onboarding@resend.dev>";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  if (!resend) {
    console.warn(
      `[email] RESEND_API_KEY not set — skipping send. To: ${to}, Subject: ${subject}`
    );
    return { skipped: true as const };
  }

  return resend.emails.send({ from: FROM_EMAIL, to, subject, html });
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
