import { projectTypes } from "@/lib/constants";

export type ContactFormPayload = {
  name: string;
  email: string;
  company?: string;
  preferredDate?: string;
  preferredTime?: string;
  projectType: string;
  projectTypeOther?: string;
};

function formatPreferredTime(payload: ContactFormPayload): string {
  if (!payload.preferredDate && !payload.preferredTime) return "Not specified";
  const parts = [payload.preferredDate, payload.preferredTime].filter(Boolean);
  return `${parts.join(" at ")} (IST)`;
}

export function getProjectTypeLabel(payload: ContactFormPayload): string {
  if (payload.projectType === "other") {
    return payload.projectTypeOther?.trim() || "Other";
  }
  return projectTypes.find((type) => type.value === payload.projectType)?.label || payload.projectType;
}

export function formatWhatsAppMessage(payload: ContactFormPayload): string {
  return [
    "Hi KIPTECH, I'd like to discuss a project.",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company?.trim() || "—"}`,
    `Project type: ${getProjectTypeLabel(payload)}`,
    `Best time to connect: ${formatPreferredTime(payload)}`,
  ].join("\n");
}

export function buildWhatsAppUrl(payload: ContactFormPayload, whatsappNumber: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formatWhatsAppMessage(payload))}`;
}
