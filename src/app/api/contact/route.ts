import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/constants";
import {
  formatContactHtml,
  formatContactPlainText,
  type ContactFormPayload,
} from "@/lib/contact-message";

function isValidPayload(body: unknown): body is ContactFormPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" &&
    b.name.trim().length > 0 &&
    typeof b.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.message === "string" &&
    b.message.trim().length > 0
  );
}

async function sendWhatsAppNotification(text: string): Promise<boolean> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const notifyTo = process.env.WHATSAPP_NOTIFY_TO || siteConfig.whatsapp;

  if (!token || !phoneNumberId) return false;

  const res = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: notifyTo.replace(/\D/g, ""),
      type: "text",
      text: { body: text },
    }),
  });

  return res.ok;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!isValidPayload(body)) {
      return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
    }

    const payload: ContactFormPayload = {
      name: body.name.trim(),
      email: body.email.trim(),
      company: body.company?.trim() || "",
      preferredDate: body.preferredDate || "",
      preferredTime: body.preferredTime || "",
      message: body.message.trim(),
    };

    const plainText = formatContactPlainText(payload);
    const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(plainText)}`;

    let emailSent = false;
    let whatsappSent = false;

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || "KIPTECH Contact <onboarding@resend.dev>",
        to: process.env.CONTACT_EMAIL || siteConfig.email,
        replyTo: payload.email,
        subject: `Consultation request from ${payload.name}`,
        html: formatContactHtml(payload),
        text: plainText,
      });
      if (error) {
        console.error("Resend error:", error);
        return NextResponse.json({ error: "Failed to send email. Please try again." }, { status: 500 });
      }
      emailSent = true;
    }

    try {
      whatsappSent = await sendWhatsAppNotification(plainText);
    } catch (err) {
      console.error("WhatsApp API error:", err);
    }

    return NextResponse.json({
      ok: true,
      emailSent,
      whatsappSent,
      whatsappUrl,
      emailFallback: !emailSent,
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
