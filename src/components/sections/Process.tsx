import { ClipboardCheck, MessagesSquare, Repeat, Search } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { M, Scope } from "../ui/Motion";

const STEPS = [
  {
    icon: MessagesSquare,
    title: "Conversa inicial",
    description: "Entendemos o momento da sua empresa e o que você espera da contabilidade. Sem compromisso.",
  },
  {
    icon: Search,
    title: "Diagnóstico",
    description: "Analisamos regime tributário, obrigações em aberto e pontos de economia dentro da lei.",
  },
  {
    icon: Repeat,
    title: "Migração tranquila",
    description: "Cuidamos da transição com o escritório anterior, sem multas e sem perder prazos.",
  },
  {
    icon: ClipboardCheck,
    title: "Acompanhamento mensal",
    description: "Checklist de documentos sob medida e canal direto com o time responsável pela sua conta.",
  },
];

export function Process() {
  return (
    <section id="processo" className="relative bg-navy-900 py-28">
      <Scope className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          eyebrow="Como funciona"
          title={
            <>
              Trocar de contador é mais simples{" "}
              <span className="italic text-gold-400">do que parece.</span>
            </>
          }
          description="A migração pode acontecer a qualquer momento do ano. Você só acompanha — a gente cuida do resto."
        />

        <div className="relative mt-16">
          {/* linha que conecta as etapas, com pulso de luz correndo (loop ambiente) */}
          <div
            className="pointer-events-none absolute left-7 right-7 top-7 hidden h-px overflow-hidden bg-cream/10 lg:block"
            aria-hidden="true"
          >
            <span className="loop-sweep absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
          </div>

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map(({ icon: Icon, title, description }, i) => (
              <M as="li" key={title} d={0.1 + i * 0.1} className="relative">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-500/40 bg-navy-950 text-gold-400 shadow-[0_0_0_6px_var(--color-navy-900)]">
                  <Icon size={22} strokeWidth={1.5} />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-gold-500 text-[0.7rem] font-bold text-navy-950">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium text-cream">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream-dim">{description}</p>
              </M>
            ))}
          </ol>
        </div>
      </Scope>
    </section>
  );
}
