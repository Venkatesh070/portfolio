import { cx } from "@/lib/utils";

/** Modern split styling for public email addresses: local@domain */
export function FormattedEmail({
  email,
  className,
}: {
  email: string;
  className?: string;
}) {
  const at = email.lastIndexOf("@");
  if (at <= 0) {
    return <span className={className}>{email}</span>;
  }

  return (
    <span className={cx("mail-fmt", className)}>
      <span className="mail-fmt-local">{email.slice(0, at)}</span>
      <span className="mail-fmt-at" aria-hidden="true">
        @
      </span>
      <span className="mail-fmt-domain">{email.slice(at + 1)}</span>
    </span>
  );
}
