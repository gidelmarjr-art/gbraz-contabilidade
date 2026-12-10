import { motion, type Variants } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

/**
 * Motor de animação da landing — segue o "Manual de Movimento":
 *  - uma curva só (easeOut 0, 0, .58, 1)
 *  - entrada de 20 px em 500 ms, uma única vez
 *  - cascata de 100 em 100 ms dentro de cada seção
 *  - dispara quando 20% da seção está visível
 */
import { EASE_OUT } from "./easing";

type Custom = { d?: number; y?: number; x?: number; dur?: number };

const up: Variants = {
  hidden: ({ y = 20, x = 0 }: Custom = {}) => ({ opacity: 0, y, x }),
  show: ({ d = 0, dur = 0.5 }: Custom = {}) => ({
    opacity: 1,
    y: 0,
    x: 0,
    transition: { duration: dur, ease: EASE_OUT, delay: d },
  }),
};

const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3, ease: [0.25, 0.1, 0.35, 1] } },
};

const TAGS = {
  div: motion.div,
  section: motion.section,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  li: motion.li,
  ul: motion.ul,
  span: motion.span,
  figure: motion.figure,
  form: motion.form,
} as const;
type Tag = keyof typeof TAGS;

interface ScopeProps {
  children: ReactNode;
  as?: Tag;
  amount?: number;
  className?: string;
  id?: string;
  style?: CSSProperties;
  /** anima ao carregar a página em vez de ao rolar (hero) */
  onLoad?: boolean;
}

/** Observa a área e libera a cascata de todos os <M> dentro dela. */
export function Scope({ children, as = "div", amount = 0.2, onLoad, ...rest }: ScopeProps) {
  const Comp = TAGS[as];
  const trigger = onLoad
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, amount } };
  return (
    <Comp initial="hidden" {...trigger} {...rest}>
      {children}
    </Comp>
  );
}

interface MProps extends Custom {
  children?: ReactNode;
  as?: Tag;
  v?: "up" | "fade";
  className?: string;
  style?: CSSProperties;
}

/** Elemento animado: recebe o atraso (d) e o deslocamento (y / x). */
export function M({ children, as = "div", v = "up", d, y, x, dur, ...rest }: MProps) {
  const Comp = TAGS[as];
  return (
    <Comp variants={v === "fade" ? fade : up} custom={{ d, y, x, dur }} {...rest}>
      {children}
    </Comp>
  );
}

/**
 * Movimento 3 — título letra a letra. Cada letra sai do desfoque 20 ms depois
 * da anterior. O aria-label mantém o texto legível para leitores de tela.
 */
export function TextReveal({
  lines,
  start = 0.1,
  step = 0.02,
}: {
  lines: { text: string; className?: string }[];
  start?: number;
  step?: number;
}) {
  let i = 0;
  return (
    <>
      <span className="sr-only">{lines.map((l) => l.text).join(" ")}</span>
      {lines.map((line) => (
        <span key={line.text} className={`block ${line.className ?? ""}`} aria-hidden="true">
          {line.text.split(" ").map((word, wi, arr) => (
            <span key={wi}>
              <span className="tr-w">
                {word.split("").map((ch, ci) => (
                  <span
                    key={ci}
                    className="tr-l"
                    style={{ "--d": `${(start + i++ * step).toFixed(2)}s` } as CSSProperties}
                  >
                    {ch}
                  </span>
                ))}
              </span>
              {wi < arr.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}
