import { Quote } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Marquee } from "../ui/Marquee";
import { M, Scope } from "../ui/Motion";

/**
 * ⚠️ Depoimentos de exemplo — substitua pelos relatos reais de clientes
 * da G Braz antes de publicar o site.
 */
const TESTIMONIALS = [
  {
    quote:
      "Desde que fechamos com a GBraz, deixamos de correr atrás de prazo. Eles avisam antes da gente perguntar.",
    name: "Cliente exemplo",
    role: "Comércio varejista",
  },
  {
    quote:
      "O que mais valorizo é a clareza: sei exatamente onde estamos e o que precisa ser ajustado a cada mês.",
    name: "Cliente exemplo",
    role: "Prestação de serviços",
  },
  {
    quote:
      "Migramos de outro escritório e a diferença no atendimento foi imediata: respostas rápidas e diretas.",
    name: "Cliente exemplo",
    role: "Indústria de pequeno porte",
  },
  {
    quote:
      "Abrir a empresa parecia complicado. A GBraz resolveu registro, enquadramento e licenças sem eu precisar me preocupar.",
    name: "Cliente exemplo",
    role: "Empresa recém-aberta",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="relative overflow-hidden bg-navy-950 py-28">
      <Scope>
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeading
            eyebrow="Depoimentos"
            title={
              <>
                O que dizem os clientes que <span className="italic text-gold-400">confiam na GBraz.</span>
              </>
            }
            align="center"
          />
        </div>

        {/* Movimento 6 — depoimentos precisam ser lidos: faixa lenta (40 s), pausa no hover */}
        <M d={0.1} className="mt-16">
          <Marquee
            speed={45}
            gap="1.5rem"
            items={TESTIMONIALS.map((item, i) => (
              <figure
                key={i}
                className="flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border border-cream/10 bg-navy-900/70 p-8 transition-colors duration-300 hover:border-gold-500/40 sm:w-[400px]"
              >
                <Quote className="text-gold-500/80" size={26} strokeWidth={1.5} />
                <blockquote className="mt-5 flex-1 font-display text-xl italic leading-relaxed text-cream/90 sm:text-2xl">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-cream/10 pt-5 text-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/15 font-display text-lg text-gold-300">
                    {item.role.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold text-cream">{item.name}</span>
                    <span className="text-cream-dim">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          />
        </M>
      </Scope>
    </section>
  );
}
