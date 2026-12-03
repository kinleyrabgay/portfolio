import type { Enquiry } from "../mailer";

/** Site palette in hex (email clients do not support oklch). */
const c = { page: "#efede8", card: "#f7f6f2", white: "#ffffff", ink: "#1a1816", muted: "#6b6864", line: "#e2dfd9", signal: "#d6401f" };
const sans = "'DM Sans',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
const mono = "'DM Mono',ui-monospace,Menlo,Consolas,monospace";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

const label = (text: string) =>
  `<p style="margin:0 0 6px;font:500 11px/1.4 ${mono};letter-spacing:.12em;text-transform:uppercase;color:${c.muted}">${text}</p>`;

/**
 * Notification for a contact-form enquiry, in the site's look: the
 * "Kinley Rabgay." wordmark as live text, sender details, the message on
 * a white card and one reply button. Tables and inline styles only.
 */
export function enquiryEmail({ name, email, message }: Enquiry, site: { name: string; domain: string }) {
  const first = name.split(/\s+/)[0];
  const received = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Thimphu",
  }).format(new Date());
  const reply = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Re: your enquiry")}`;

  const html = `<!doctype html><html><body style="margin:0;padding:0;background:${c.page}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.page};padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${c.card};border:1px solid ${c.line};border-radius:20px">
<tr><td style="padding:28px 32px;border-bottom:1px solid ${c.line}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td style="font:600 18px/1 ${sans};letter-spacing:-.02em;color:${c.ink}">${esc(site.name)}<span style="color:${c.signal}">.</span></td>
    <td align="right" style="font:500 11px/1 ${mono};letter-spacing:.12em;text-transform:uppercase;color:${c.muted}">New enquiry</td>
  </tr></table>
</td></tr>
<tr><td style="padding:32px 32px 8px">
  <h1 style="margin:0;font:600 26px/1.2 ${sans};letter-spacing:-.025em;color:${c.ink}">${esc(first)} sent you a message</h1>
</td></tr>
<tr><td style="padding:20px 32px 0">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td valign="top" style="padding-right:16px">${label("From")}<p style="margin:0;font:400 15px/1.5 ${sans};color:${c.ink}">${esc(name)}</p></td>
    <td valign="top">${label("Email")}<a href="mailto:${esc(email)}" style="font:400 15px/1.5 ${sans};color:${c.ink}">${esc(email)}</a></td>
  </tr></table>
</td></tr>
<tr><td style="padding:24px 32px 0">
  ${label("Message")}
  <div style="background:${c.white};border:1px solid ${c.line};border-radius:14px;padding:20px 22px;font:400 15px/1.65 ${sans};color:${c.ink};white-space:pre-wrap">${esc(message)}</div>
</td></tr>
<tr><td style="padding:28px 32px 32px">
  <a href="${reply}" style="display:inline-block;background:${c.ink};color:${c.card};text-decoration:none;font:500 14px/1 ${sans};padding:14px 22px;border-radius:999px">Reply to ${esc(first)}</a>
</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid ${c.line};font:400 12px/1.6 ${sans};color:${c.muted}">
  Received ${esc(received)} (Thimphu) from the contact form on ${esc(site.domain)}. Replying to this email goes straight to ${esc(first)}.
</td></tr>
</table></td></tr></table></body></html>`;

  const text = `New enquiry from ${name} <${email}>\nReceived ${received} (Thimphu)\n\n${message}\n\nReply to this email to answer ${first}.\n${site.domain}`;

  return { subject: `New enquiry from ${name}`, html, text };
}
