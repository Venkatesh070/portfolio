import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/utils";

const variants = {
  primary:
    "bg-accent text-white shadow-[0_12px_32px_-16px_rgba(76,141,255,0.95)] hover:bg-accent-bright",
  secondary:
    "border border-white/15 bg-white/[0.04] text-foreground hover:border-white/30 hover:bg-white/[0.08]",
  ghost: "text-muted hover:text-foreground",
  purple: "bg-[#6d5efc] text-white hover:bg-[#7d70ff]",
} as const;

type Variant = keyof typeof variants;

type Common = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonProps = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type LinkProps = Common &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & {
    href: string;
  };

function classes(variant: Variant, className?: string) {
  return cx(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );
}

function isLinkProps(props: ButtonProps | LinkProps): props is LinkProps {
  return typeof props.href === "string";
}

export function Button(props: ButtonProps | LinkProps) {
  const variant = props.variant ?? "primary";
  const className = classes(variant, props.className);

  if (isLinkProps(props)) {
    const { href, children, download } = props;
    const external = href.startsWith("http://") || href.startsWith("https://");
    const native =
      download != null ||
      href.includes("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      external;

    if (native) {
      return (
        <a
          href={href}
          className={className}
          download={download}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={className}
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-busy={props["aria-busy"]}
    >
      {props.children}
    </button>
  );
}
