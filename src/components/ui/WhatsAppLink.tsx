import { withUtm } from "@/lib/seo";
import { getPublicContacts, whatsappHref } from "@/lib/utils";

type WhatsAppLinkProps = {
  className?: string;
  label?: string;
  onClick?: () => void;
};

export function WhatsAppLink({
  className = "",
  label = "WhatsApp",
  onClick,
}: WhatsAppLinkProps) {
  const { whatsapp } = getPublicContacts();
  if (!whatsapp) return null;

  return (
    <a
      className={["wa-chat", className].filter(Boolean).join(" ")}
      href={withUtm(whatsappHref(whatsapp), {
        source: "website",
        medium: "whatsapp",
        campaign: "portfolio",
        content: "whatsapp_button",
      })}
      target="_blank"
      rel="noopener noreferrer"
      data-analytics="WhatsApp"
      data-analytics-id="whatsapp"
      onClick={onClick}
    >
      <span className="wa-chat-icon" aria-hidden="true">
        <WhatsAppGlyph />
      </span>
      <span className="wa-chat-label">{label}</span>
    </a>
  );
}

export function WhatsAppGlyph({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.79 14.16c-.24.68-1.42 1.25-1.96 1.33-.5.07-1.14.1-1.84-.12-.42-.13-.97-.32-1.67-.62-2.94-1.27-4.85-4.22-5-4.41-.14-.19-1.19-1.58-1.19-3.02 0-1.43.75-2.14 1.02-2.43.26-.29.58-.36.77-.36h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.56.17.27.75 1.23 1.61 1.99 1.1.98 2.03 1.29 2.32 1.43.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.14.26.1 1.67.79 1.95.93.29.14.48.21.55.33.07.12.07.68-.17 1.36z" />
    </svg>
  );
}

export function getWhatsAppChatHref() {
  const { whatsapp } = getPublicContacts();
  if (!whatsapp) return "";
  return withUtm(whatsappHref(whatsapp), {
    source: "website",
    medium: "whatsapp",
    campaign: "portfolio",
    content: "chat_launcher",
  });
}
