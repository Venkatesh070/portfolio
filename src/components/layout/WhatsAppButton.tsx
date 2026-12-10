import { MessageCircle } from "lucide-react";
import { getPublicContacts, whatsappHref } from "@/lib/utils";

export function WhatsAppButton() {
  const { whatsapp } = getPublicContacts();
  if (!whatsapp) return null;

  return (
    <a
      href={whatsappHref(whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-6 z-30 inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-4 py-3 text-sm text-white lg:hidden"
    >
      <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
      WhatsApp
    </a>
  );
}
