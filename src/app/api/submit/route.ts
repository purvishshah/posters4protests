import { NextResponse } from "next/server";
import { z } from "zod";
import { ADMIN_EMAIL, escapeHtml, sendEmail } from "@/lib/email";

const submitSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  city: z.string().trim().min(1, "City is required").max(200),
  language: z.string().trim().min(1, "Language is required").max(100),
  quote: z.string().trim().min(3, "Tell us your idea or quote").max(2000),
  context: z.string().trim().max(2000).optional().or(z.literal("")),
  referenceLink: z.string().trim().max(500).optional().or(z.literal("")),
  urgency: z.string().trim().max(100).optional().or(z.literal("")),
  // Honeypot field — real users never fill this in.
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

  const parsed = submitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid submission" },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot tripped — pretend success, drop silently.
  if (data.company) {
    return NextResponse.json({ ok: true });
  }

  const adminHtml = `
    <h2>New poster idea submitted</h2>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(data.phone || "—")}</p>
    <p><strong>City:</strong> ${escapeHtml(data.city)}</p>
    <p><strong>Language:</strong> ${escapeHtml(data.language)}</p>
    <p><strong>Urgency:</strong> ${escapeHtml(data.urgency || "Not specified")}</p>
    <p><strong>Reference link:</strong> ${escapeHtml(data.referenceLink || "—")}</p>
    <p><strong>Quote / idea:</strong></p>
    <blockquote>${escapeHtml(data.quote)}</blockquote>
    <p><strong>Context:</strong></p>
    <p>${escapeHtml(data.context || "—")}</p>
    <hr />
    <p>Assign a designer manually and follow up with the submitter directly at ${escapeHtml(data.email)}.</p>
  `;

  const confirmationHtml = `
    <p>Hi ${escapeHtml(data.name)},</p>
    <p>Thanks for sharing your idea with Posters4Protests! Here's what you sent us:</p>
    <blockquote>${escapeHtml(data.quote)}</blockquote>
    <p>A volunteer designer from our community will pick this up and send you back a free, print-ready A3 poster. This usually takes a few days depending on designer availability.</p>
    <p>In the meantime, stay safe and take care.</p>
    <p>— Posters4Protests</p>
  `;

  await Promise.all([
    sendEmail({
      to: ADMIN_EMAIL,
      subject: `New poster idea from ${data.name} (${data.city})`,
      html: adminHtml,
    }),
    sendEmail({
      to: data.email,
      subject: "We got your idea — Posters4Protests",
      html: confirmationHtml,
    }),
  ]);

  return NextResponse.json({ ok: true });
}
