import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  FileSpreadsheet,
  LineChart,
  ReceiptText,
  Users,
} from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { SpotlightCard } from "../ui/SpotlightCard";
import { Marquee } from "../ui/Marquee";
import { M, Scope } from "../ui/Motion";
import { Button } from "../ui/Button";

const SERVICES = [
  {
    icon: Calculator,
    title: "Contabilidade empresarial",
    description:
      "Escrituração contábil, balanços e demonstrativos entregues em dia, com relatórios que fazem sentido para o seu negócio — não só para o fisco.",
    tags: ["Escrituração", "Balanço patrimonial", "DRE", "Relatórios mensais"],
    featured: true,
  },
  {
    icon: Building2,
    title: "Abertura e legalização",
    description:
      "Registro, enquadramento tributário e licenças para você começar com o pé direito.",
  },
  {
    icon: Users,
    title: "Departamento pessoal",
    description:
      "Folha, admissões, rescisões e obrigações trabalhistas conduzidas com atenção a cada detalhe.",
  },
  {
    icon: ReceiptText,
    title: "Planejamento tributário",
    description:
      "Análise do regime mais adequado para reduzir custos dentro da lei e evitar surpresas com o fisco.",
  },
  {
    icon: LineChart,
    title: "Consultoria financeira",
    description:
      "Indicadores e fluxo de caixa lidos com você, para decidir investimento, preço e crescimento.",
  },
  {
    icon: FileSpreadsheet,
    title: "Imposto de renda PF",
    description:
      "Declaração completa e planejamento anual para sócios e administradores, com prazos monitorados.",
  },
];

const KEYWORDS = [
  "Contabilidade Empresarial",
  "Planejamento Tributário",
  "Departamento Pessoal",
  "Abertura de Empresas",
  "Consultoria Financeira",
  "Imposto de Renda",
];

const cardBase =
  "h-full rounded-3xl border border-cream/10 bg-gradient-to-b from-navy-800/50 to-navy-900/30 transition-[transform,border-color,box-shadow] duration-300 ease-in-out hover:-translate-y-0.5 hover:border-gold-500/40 hover:shadow-[0_24px_50px_-24px_rgba(198,133,56,0.4)]";

export function Services() {
  const [featured, ...rest] = SERVICES;
  const FeaturedIcon = featured.icon;

  return (
    <section id="servicos" className="relative bg-navy-950 pb-28 pt-10">
      <div className="gold-hairline mx-auto max-w-7xl" />
      <Marquee
        className="py-10"
        speed={30}
        gap="2.5rem"
        items={KEYWORDS.flatMap((k) => [
          <span key={k} className="font-display text-3xl italic text-cream/30 sm:text-4xl">
            {k}
          </span>,
          <span key={k + "-sep"} className="text-gold-500/60" aria-hidden="true">
            ✦
          </span>,
        ])}
      />
      <div className="gold-hairline mx-auto mb-24 max-w-7xl" />

      <Scope className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Serviços"
            title={
              <>
                Suporte contábil completo,{" "}
                <span className="italic text-gold-400">do CNPJ ao balanço.</span>
              </>
            }
            description="Cada serviço é conduzido pelo mesmo time, para que a sua empresa tenha uma visão única — e não informações espalhadas entre planilhas."
          />
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* destaque: ocupa duas colunas */}
          <M d={0.1} className="sm:col-span-2">
            <SpotlightCard className={`${cardBase} p-8 lg:p-10`}>
              <div className="relative flex h-full flex-col justify-between gap-10 lg:flex-row lg:items-end">
                <div className="max-w-md">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500 text-navy-950">
                    <FeaturedIcon size={24} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-7 font-display text-3xl font-medium text-cream sm:text-4xl">
                    {featured.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-cream-dim">{featured.description}</p>
                </div>
                <ul className="flex flex-wrap gap-2 lg:max-w-[14rem] lg:justify-end">
                  {featured.tags?.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-cream/10 bg-navy-950/50 px-3 py-1.5 text-xs text-cream/80"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </M>

          {rest.map(({ icon: Icon, title, description }, i) => (
            <M key={title} d={0.2 + i * 0.1}>
              <SpotlightCard className={`${cardBase} group p-8`}>
                <div className="relative flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/10 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-cream/20 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-400"
                  />
                </div>
                <h3 className="relative mt-7 font-display text-2xl font-medium text-cream">{title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-cream-dim">{description}</p>
              </SpotlightCard>
            </M>
          ))}

          {/* chamada para ação ocupa o espaço restante */}
          <M d={0.7} className="lg:col-span-2">
            <div className="relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-gradient-to-br from-gold-500 to-gold-700 p-8 text-navy-950">
              <span
                className="pointer-events-none absolute -right-6 -top-10 font-display text-[10rem] italic leading-none text-navy-950/10"
                aria-hidden="true"
              >
                G
              </span>
              <div className="relative">
                <h3 className="font-display text-3xl font-semibold leading-tight">
                  Não sabe por onde começar?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-950/80">
                  Conte o momento da sua empresa e indicamos o caminho — sem compromisso.
                </p>
              </div>
              <Button as="a" href="#contato" variant="light" className="relative self-start">
                Falar com um contador
                <ArrowRight size={16} />
              </Button>
            </div>
          </M>
        </div>
      </Scope>
    </section>
  );
}
