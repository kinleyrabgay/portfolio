import "server-only";

import nodemailer from "nodemailer";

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

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Sends one enquiry to CONTACT_TO; reply goes straight to the sender. */
export async function sendEnquiry({ name, email, message }: Enquiry) {
  const transport = mailer();
  if (!transport) throw new Error("SMTP is not configured");

  const to = process.env.CONTACT_TO || process.env.SMTP_USER!;
  await transport.sendMail({
    from: `"Portfolio contact" <${process.env.SMTP_USER}>`,
    to,
    replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
    subject: `New enquiry from ${name}`,
    text: `${message}\n\n- ${name} <${email}>`,
    html: `<p>${escape(message).replace(/\n/g, "<br>")}</p><p>- ${escape(name)} &lt;${escape(email)}&gt;</p>`,
  });
}
