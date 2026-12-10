import type { CSSProperties, ReactNode } from "react";

interface MarqueeProps {
  items: ReactNode[];
  className?: string;
  reverse?: boolean;
  /** segundos por volta — quanto maior o conteúdo, mais lento */
  speed?: number;
  gap?: string;
  copies?: number;
}

/**
 * Movimento 6 — faixa infinita. O conteúdo é repetido e cada cópia anda
 * exatamente o próprio tamanho + o espaço entre elas, então a emenda não
 * aparece. Pausa com o mouse em cima.
 */
export function Marquee({
  items,
  className = "",
  reverse = false,
  speed = 28,
  gap = "2rem",
  copies = 3,
}: MarqueeProps) {
  return (
    <div
      className={`mq ${reverse ? "rev" : ""} ${className}`}
      style={{ "--gap": gap } as CSSProperties}
    >
      {Array.from({ length: copies }, (_, c) => (
        <div
          key={c}
          className="mq-track"
          style={{ "--dur": `${speed}s` } as CSSProperties}
          aria-hidden={c > 0 ? true : undefined}
        >
          {items}
        </div>
      ))}
    </div>
  );
}
