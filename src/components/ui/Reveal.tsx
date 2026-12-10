import type { ReactNode } from "react";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={className ? `reveal-in ${className}` : "reveal-in"} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
