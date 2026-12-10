import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Check, X } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Scope } from "../ui/Motion";

const COMMON = [
  "Você descobre o imposto no dia do vencimento",
  "Dúvida vira protocolo em central de atendimento",
  "Relatórios que ninguém consegue ler",
  "Regime tributário definido uma vez e esquecido",
];

const GBRAZ = [
  "Avisamos dos prazos antes de você perguntar",
  "Canal direto com quem cuida da sua conta, por WhatsApp ou e-mail",
  "Números traduzidos em decisões práticas para o seu negócio",
  "Regime revisado periodicamente para pagar menos, dentro da lei",
];

/**
 * Movimento 7 — ligado à rolagem. As duas colunas não têm duração: a posição
 * depende de quanto você rolou (topo a 90% → 50% da tela), suavizada por mola.
 */
export function Differentials() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.5"] });
  const p = useSpring(scrollYProgress, { stiffness: 100, damping: 15, mass: 0.1 });

  const leftX = useTransform(p, [0, 1], [-120, 0]);
  const rightX = useTransform(p, [0, 1], [120, 0]);
  const y = useTransform(p, [0, 1], [60, 0]);
  const opacity = useTransform(p, [0, 1], [0, 1]);

  const leftStyle = reduce ? undefined : { x: leftX, y, opacity };
  const rightStyle = reduce ? undefined : { x: rightX, y, opacity };

  return (
    <section id="diferenciais" className="relative overflow-hidden bg-navy-900 py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <Scope>
          <SectionHeading
            align="center"
            eyebrow="Diferenciais"
            title={
              <>
                Contabilidade que <span className="italic text-gold-400">se antecipa.</span>
              </>
            }
            description="A diferença entre um contador que só entrega guias e um parceiro que acompanha o seu negócio aparece todo mês."
          />
        </Scope>

        <div ref={ref} className="mt-16 grid gap-5 lg:grid-cols-2">
          <motion.div
            style={leftStyle}
            className="rounded-3xl border border-cream/[0.08] bg-navy-950/40 p-8 lg:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream-dim">
              Contabilidade tradicional
            </p>
            <ul className="mt-7 flex flex-col gap-5">
              {COMMON.map((item) => (
                <li key={item} className="flex items-start gap-4 text-cream/55">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream/[0.06] text-cream/40">
                    <X size={13} strokeWidth={2.5} />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            style={rightStyle}
            className="relative overflow-hidden rounded-3xl border border-gold-500/40 bg-gradient-to-br from-navy-800 to-navy-900 p-8 shadow-[0_30px_70px_-35px_rgba(198,133,56,0.5)] lg:p-10"
          >
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gold-500/15 blur-3xl"
              aria-hidden="true"
            />
            <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              Com a GBraz
            </p>
            <ul className="relative mt-7 flex flex-col gap-5">
              {GBRAZ.map((item) => (
                <li key={item} className="flex items-start gap-4 text-cream">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
