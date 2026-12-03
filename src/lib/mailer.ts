import "server-only";

import nodemailer from "nodemailer";

import { enquiryEmail } from "./email/enquiry-email";

/**
 * SMTP transport from env. Works with any SMTP provider; for Gmail use
 * smtp.gmail.com:465 and an App Password (Google account > Security >
 * App passwords), never the account password.
 */
export function mailer() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;

  const port = Number(SMTP_PORT ?? 465);
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export type Enquiry = { name: string; email: string; message: string };

/** Sends one enquiry to CONTACT_TO; reply goes straight to the sender. */
export async function sendEnquiry(enquiry: Enquiry) {
  const transport = mailer();
  if (!transport) throw new Error("SMTP is not configured");

  const domain = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "kinleyrabgay.com";
  const { subject, html, text } = enquiryEmail(enquiry, { name: "Kinley Rabgay", domain });
  await transport.sendMail({
    from: `"Kinley Rabgay - Portfolio" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_TO || process.env.SMTP_USER!,
    replyTo: `"${enquiry.name.replace(/["\r\n]/g, "")}" <${enquiry.email}>`,
    subject,
    text,
    html,
  });
}
