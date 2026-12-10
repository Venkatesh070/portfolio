import "server-only";

import { sendContactEmail } from "@/lib/email";
import {
  buildEnquiryPlainText,
  type EnquiryEmailData,
} from "@/lib/enquiryEmailFormat";
import type { ContactPayload } from "@/lib/validations";
import { DEFAULT_WHATSAPP } from "@/lib/utils";

function enquiryText(data: ContactPayload) {
  return buildEnquiryPlainText(data as EnquiryEmailData);
}

function whatsappRecipient() {
  const digits = (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || DEFAULT_WHATSAPP
  ).replace(/\D/g, "");
  if (!digits) return "";
  return digits.startsWith("+") ? digits : `+${digits}`;
}

/**
 * WhatsApp alerts via TextMeBot (your linked WhatsApp number).
 * Setup: https://api.textmebot.com/addphone.php?apikey=YOUR_KEY
 * Docs: https://textmebot.com/send-text-messages/
 */
export async function sendEnquiryWhatsApp(data: ContactPayload) {
  const apiKey = process.env.TEXTMEBOT_API_KEY?.trim();
  const recipient = whatsappRecipient();

  if (!apiKey) {
    throw new Error("TEXTMEBOT_NOT_CONFIGURED");
  }
  if (!recipient) {
    throw new Error("WHATSAPP_NUMBER_MISSING");
  }

  const url = new URL("https://api.textmebot.com/send.php");
  url.searchParams.set("recipient", recipient);
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set("text", enquiryText(data));
  url.searchParams.set("json", "yes");

  const response = await fetch(url.toString(), { method: "GET" });
  const raw = await response.text().catch(() => "");
  let result: { status?: string; comment?: string } | null = null;
  try {
    result = JSON.parse(raw) as { status?: string; comment?: string };
  } catch {
    result = null;
  }

  if (!response.ok || result?.status !== "success") {
    const hint =
      result?.comment ||
      (raw.toLowerCase().includes("addphone") || raw.toLowerCase().includes("asociated")
        ? "Link WhatsApp first: open the TextMeBot addphone link for your API key."
        : raw.slice(0, 200) || "WHATSAPP_SEND_FAILED");
    console.error("TextMeBot WhatsApp send failed.", response.status, raw.slice(0, 500));
    throw new Error(hint);
  }
}

/** Free Telegram alerts — create a bot with @BotFather, then message it once. */
export async function sendEnquiryTelegram(data: ContactPayload) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    throw new Error("TELEGRAM_NOT_CONFIGURED");
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: enquiryText(data),
    }),
  });

  const result = (await response.json().catch(() => null)) as
    | { ok?: boolean; description?: string }
    | null;

  if (!response.ok || !result?.ok) {
    console.error("Telegram enquiry alert failed.", result);
    throw new Error("TELEGRAM_SEND_FAILED");
  }
}

export async function deliverEnquiry(data: ContactPayload) {
  await sendContactEmail(data);

  let whatsappSent = false;
  let telegramSent = false;

  try {
    await sendEnquiryWhatsApp(data);
    whatsappSent = true;
  } catch (error) {
    const code = error instanceof Error ? error.message : "WHATSAPP_SEND_FAILED";
    if (code !== "TEXTMEBOT_NOT_CONFIGURED") {
      console.error("WhatsApp delivery skipped.", code);
    }
  }

  try {
    await sendEnquiryTelegram(data);
    telegramSent = true;
  } catch (error) {
    const code = error instanceof Error ? error.message : "TELEGRAM_SEND_FAILED";
    if (code !== "TELEGRAM_NOT_CONFIGURED") {
      console.error("Telegram delivery skipped.", code);
    }
  }

  return { emailSent: true, whatsappSent, telegramSent };
}
