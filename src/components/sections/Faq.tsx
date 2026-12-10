import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { Scope } from "../ui/Motion";

const FAQS = [
  {
    question: "Preciso esperar o fim do ano fiscal para trocar de contador?",
    answer:
      "Não. A migração pode acontecer a qualquer momento: cuidamos de toda a transição, incluindo a solicitação dos arquivos com o escritório anterior, sem gerar multas ou perda de prazos.",
  },
  {
    question: "Vocês atendem empresas de qualquer porte?",
    answer:
      "Atendemos MEI, microempresas e pequenas e médias empresas de diversos segmentos, com planos de atendimento ajustados ao volume de operações de cada negócio.",
  },
  {
    question: "Como funciona a comunicação no dia a dia?",
    answer:
      "Você tem um canal direto com o time responsável pela sua conta, sem centrais de atendimento genéricas. Dúvidas rápidas são respondidas por WhatsApp ou e-mail.",
  },
  {
    question: "Quais documentos preciso enviar todo mês?",
    answer:
      "Isso varia conforme o regime tributário e o tipo de negócio. No início do contrato, montamos uma checklist personalizada para deixar o envio simples e recorrente.",
  },
  {
    question: "Vocês ajudam no planejamento tributário anual?",
    answer:
      "Sim. Revisamos o enquadramento e o regime tributário periodicamente para identificar oportunidades legais de redução de carga tributária antes que decisões importantes precisem ser tomadas.",
  },
];

/** Movimento 4 — mola (80 / 12 / 0,8): entram pelos lados, alternando, e assentam. */
const SPRING = { type: "spring", stiffness: 80, damping: 12, mass: 0.8 } as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-navy-900 py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.75fr_1fr] lg:gap-24 lg:px-12">
        <Scope className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Perguntas frequentes"
            title={
              <>
                Dúvidas comuns <span className="italic text-gold-400">antes de fechar.</span>
              </>
            }
            description="Não achou a sua pergunta aqui? Fale direto com o time — respondemos rápido."
            action={
              <Button as="a" href="#contato" variant="secondary">
                Tirar uma dúvida
              </Button>
            }
          />
        </Scope>

        <motion.div
          className="flex flex-col gap-3 overflow-x-clip"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            const fromX = i % 2 === 0 ? -80 : 80;
            return (
              <motion.div
                key={faq.question}
                variants={{
                  hidden: { opacity: 0, x: fromX },
                  show: { opacity: 1, x: 0, transition: { ...SPRING, delay: i * 0.12 } },
                }}
                className={`rounded-2xl border transition-colors duration-300 ${
                  isOpen ? "border-gold-500/40 bg-navy-800/60" : "border-cream/10 bg-navy-950/30 hover:border-cream/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-5 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-xs font-semibold tabular-nums text-gold-400/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-xl text-cream sm:text-[1.35rem]">{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen ? "bg-gold-500 text-navy-950" : "bg-gold-500/10 text-gold-400"
                    }`}
                  >
                    <Plus size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-[3.6rem] pr-14 text-[0.95rem] leading-relaxed text-cream-dim">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
