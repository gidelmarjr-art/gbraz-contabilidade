import type { ReactNode } from "react";

export function Pill({
  children,
  className = "",
  dot = true,
}: {
  children: ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-navy-900/70 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-300/90 backdrop-blur-sm ${className}`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />}
      {children}
    </span>
  );
}
