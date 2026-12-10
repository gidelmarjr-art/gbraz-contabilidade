import type { ReactNode } from "react";
import { Pill } from "./Pill";
import { M } from "./Motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}

/**
 * Molde de seção: selo → título → texto → (botão), com a cascata
 * 0 / 100 / 200 / 300 ms. Deve ficar dentro de um <Scope>.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""}`}>
      <M d={0}>
        <Pill>{eyebrow}</Pill>
      </M>
      <M
        as="h2"
        d={0.1}
        className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-[-0.01em] text-cream sm:text-5xl lg:text-[3.4rem]"
      >
        {title}
      </M>
      {description && (
        <M as="p" d={0.2} className="mt-5 text-base leading-relaxed text-cream-dim sm:text-lg">
          {description}
        </M>
      )}
      {action && (
        <M d={0.3} className={`mt-8 flex ${isCenter ? "justify-center" : ""}`}>
          {action}
        </M>
      )}
    </div>
  );
}
