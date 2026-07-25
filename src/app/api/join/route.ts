import { NextResponse } from "next/server";
import { z } from "zod";
import { ADMIN_EMAIL, escapeHtml, sendEmail } from "@/lib/email";

const joinSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  city: z.string().trim().min(1, "City is required").max(200),
  portfolioLink: z.string().trim().min(1, "Share a portfolio or Instagram link").max(500),
  tools: z.string().trim().min(1, "Tell us what tools you design with").max(300),
  availability: z.string().trim().max(300).optional().or(z.literal("")),
  note: z.string().trim().max(2000).optional().or(z.literal("")),
  company: z.string().max(200).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body" },
      { status: 400 }
    );
  }

  const parsed = joinSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid application" },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.company) {
    return NextResponse.json({ ok: true });
  }

  const adminHtml = `
    <h2>New designer application</h2>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(data.phone || "—")}</p>
    <p><strong>City:</strong> ${escapeHtml(data.city)}</p>
    <p><strong>Portfolio / Instagram:</strong> ${escapeHtml(data.portfolioLink)}</p>
    <p><strong>Design tools:</strong> ${escapeHtml(data.tools)}</p>
    <p><strong>Availability:</strong> ${escapeHtml(data.availability || "Not specified")}</p>
    <p><strong>Note:</strong></p>
    <p>${escapeHtml(data.note || "—")}</p>
    <hr />
    <p>Review the portfolio and reply directly to ${escapeHtml(data.email)} to onboard them.</p>
  `;

  const confirmationHtml = `
    <p>Hi ${escapeHtml(data.name)},</p>
    <p>Thanks for offering to design for Posters4Protests! We've received your application and someone from the team will review your portfolio and get back to you shortly.</p>
    <p>— Posters4Protests</p>
  `;

  await Promise.all([
    sendEmail({
      to: ADMIN_EMAIL,
      subject: `New designer application from ${data.name} (${data.city})`,
      html: adminHtml,
    }),
    sendEmail({
      to: data.email,
      subject: "We got your application — Posters4Protests",
      html: confirmationHtml,
    }),
  ]);

  return NextResponse.json({ ok: true });
}
