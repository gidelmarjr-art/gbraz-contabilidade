import { Check } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { M, Scope } from "../ui/Motion";
import contadorPhoto from "../../assets/images/contador.jpg";

const HIGHLIGHTS = [
  "Atendimento próximo, direto com quem cuida da sua conta",
  "Time especializado em obrigações fiscais e trabalhistas",
  "Tecnologia a favor da organização financeira do seu negócio",
];

export function About() {
  return (
    <section id="sobre" className="relative bg-navy-950 py-28">
      <Scope className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-12">
        <M d={0.1} y={30} dur={0.8} className="relative mx-auto w-full max-w-sm lg:mx-0">
          {/* moldura dourada deslocada */}
          <div
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-gold-500/40"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-cream/10">
            <img
              src={contadorPhoto}
              alt="Gidelmar Braz, contador responsável pela GBraz Contabilidade, em seu escritório"
              className="aspect-[4/5] w-full object-cover object-top [filter:saturate(0.85)_contrast(1.05)]"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(12,23,38,0) 50%, rgba(12,23,38,0.85) 100%)",
              }}
            />
            <div className="absolute inset-x-6 bottom-6">
              <p className="font-display text-2xl text-cream">Gidelmar Braz</p>
              <p className="text-sm text-gold-300">Contador responsável</p>
            </div>
          </div>
        </M>

        <div>
          <SectionHeading
            eyebrow="Sobre a GBraz"
            title={
              <>
                Contabilidade pensada para apoiar decisões,{" "}
                <span className="italic text-gold-400">não só cumprir obrigações.</span>
              </>
            }
            description="Acreditamos que contabilidade boa é aquela que se antecipa: que avisa antes do prazo, explica antes de perguntar e traduz números em decisões. É assim que acompanhamos cada cliente, com atenção ao que o seu negócio realmente precisa."
          />

          <ul className="mt-10 flex flex-col gap-3">
            {HIGHLIGHTS.map((item, i) => (
              <M as="li" key={item} d={0.3 + i * 0.1}>
                <div className="flex items-center gap-4 rounded-2xl border border-cream/10 bg-navy-900/60 p-5 transition-colors duration-300 hover:border-gold-500/40">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-gold-400">
                    <Check size={15} strokeWidth={2.5} />
                  </span>
                  <p className="leading-relaxed text-cream/90">{item}</p>
                </div>
              </M>
            ))}
          </ul>
        </div>
      </Scope>
    </section>
  );
}
