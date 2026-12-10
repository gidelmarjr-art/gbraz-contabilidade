import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "../ui/Button";
import { M, Scope } from "../ui/Motion";

const WHATSAPP_LINK = `https://wa.me/5599981946846?text=${encodeURIComponent(
  "Olá! Vim pelo site da GBraz Contabilidade e gostaria de mais informações.",
)}`;

/** Chamada final com loops ambientes (pulso + anel + linhas) — Movimento 8. */
export function CtaBand() {
  return (
    <section className="relative bg-navy-950 px-4 py-20 sm:px-6">
      <Scope className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-gold-500/30 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 px-6 py-20 text-center sm:px-12">
        <div className="bg-ledger pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/25 blur-3xl"
          aria-hidden="true"
        />

        {/* linhas com pulso de luz, uma de cada lado */}
        <svg
          className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-56 md:block"
          viewBox="0 0 220 400"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 120 H90 Q110 120 110 140 V260 Q110 280 130 280 H220" stroke="rgba(243,237,224,0.08)" />
          <path className="loop-dash" pathLength={200} d="M0 120 H90 Q110 120 110 140 V260 Q110 280 130 280 H220" stroke="#d9ab52" strokeWidth="1.5" />
        </svg>
        <svg
          className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-56 -scale-x-100 md:block"
          viewBox="0 0 220 400"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 90 H70 Q90 90 90 110 V300 Q90 320 110 320 H220" stroke="rgba(243,237,224,0.08)" />
          <path
            className="loop-dash"
            style={{ animationDelay: "1.6s" }}
            pathLength={200}
            d="M0 90 H70 Q90 90 90 110 V300 Q90 320 110 320 H220"
            stroke="#d9ab52"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative">
          <M d={0} className="mx-auto flex w-fit">
            <div className="relative">
              <span className="loop-ring absolute -inset-1 rounded-[1.4rem] border-2 border-gold-400" aria-hidden="true" />
              <span className="loop-pulse flex h-16 w-16 items-center justify-center rounded-[1.25rem] border border-gold-500/60 bg-navy-950">
                <span className="font-display text-4xl italic text-gold-gradient">G</span>
              </span>
            </div>
          </M>

          <M
            as="h2"
            d={0.1}
            className="mx-auto mt-8 max-w-3xl font-display text-4xl font-medium leading-[1.05] text-cream sm:text-6xl"
          >
            Sua contabilidade em dia <span className="italic text-gold-400">já a partir deste mês.</span>
          </M>
          <M as="p" d={0.2} className="mx-auto mt-6 max-w-xl text-lg text-cream-dim">
            Uma conversa rápida é o suficiente para entender o que a sua empresa precisa.
          </M>
          <M d={0.3} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button as="a" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              <FaWhatsapp size={17} />
              Chamar no WhatsApp
            </Button>
            <Button as="a" href="#contato" variant="secondary">
              Enviar mensagem
              <ArrowRight size={16} />
            </Button>
          </M>
        </div>
      </Scope>
    </section>
  );
}
