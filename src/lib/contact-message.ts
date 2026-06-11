export type ContactFormPayload = {
  name: string;
  email: string;
  company?: string;
  preferredDate?: string;
  preferredTime?: string;
  message: string;
};

function formatPreferredTime(payload: ContactFormPayload): string {
  if (!payload.preferredDate && !payload.preferredTime) return "Not specified";
  const parts = [payload.preferredDate, payload.preferredTime].filter(Boolean);
  return `${parts.join(" at ")} (IST)`;
}

export function formatContactPlainText(payload: ContactFormPayload): string {
  return [
    "New consultation request — KIPTECH",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company || "—"}`,
    `Best time to connect: ${formatPreferredTime(payload)}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");
}

export function formatContactHtml(payload: ContactFormPayload): string {
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return `
    <h2>New consultation request</h2>
    <p><strong>Name:</strong> ${esc(payload.name)}</p>
    <p><strong>Email:</strong> <a href="mailto:${esc(payload.email)}">${esc(payload.email)}</a></p>
    <p><strong>Company:</strong> ${esc(payload.company || "—")}</p>
    <p><strong>Best time to connect:</strong> ${esc(formatPreferredTime(payload))}</p>
    <hr />
    <p><strong>Message:</strong></p>
    <p>${esc(payload.message).replace(/\n/g, "<br />")}</p>
  `;
}
