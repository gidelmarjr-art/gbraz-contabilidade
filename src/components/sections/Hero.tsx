import { useRef } from "react";
import type { MouseEvent } from "react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Button } from "../ui/Button";
import { Pill } from "../ui/Pill";
import { M, Scope, TextReveal } from "../ui/Motion";
import contadorPhoto from "../../assets/images/contador.jpg";

const TRUST = ["Atendimento consultivo", "Time especializado", "Prazos sempre em dia"];

/** Painel ilustrativo: mostra como o cliente acompanha o mês com a GBraz. */
const OBLIGATIONS = [
  { name: "DAS · Simples Nacional", status: "Enviado", done: true },
  { name: "Folha de pagamento", status: "Processada", done: true },
  { name: "FGTS Digital", status: "Pago", done: true },
  { name: "DCTFWeb", status: "Transmitida", done: true },
  { name: "Balancete mensal", status: "Em revisão", done: false },
];

const CASHFLOW = [42, 55, 48, 63, 58, 72, 80];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-navy-950 pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44"
    >
      {/* fundo: grade de livro-caixa + brilhos navy/dourado */}
      <div className="bg-ledger pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 30% 0%, rgba(41,74,107,0.55), transparent 65%), radial-gradient(ellipse 40% 45% at 85% 55%, rgba(198,133,56,0.16), transparent 65%)",
        }}
        aria-hidden="true"
      />

      <Scope
        onLoad
        className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-12"
      >
        <div className="text-center lg:text-left">
          <M d={0} y={10}>
            <Pill>
              <span className="hidden sm:inline">Escritório de contabilidade ·</span>
              <span className="sm:hidden">Contabilidade ·</span> Imperatriz, MA
            </Pill>
          </M>

          <h1 className="mt-7 font-display text-[2.9rem] font-medium leading-[1.02] tracking-[-0.015em] text-cream sm:text-7xl lg:text-[3.6rem] xl:text-[4.4rem]">
            <TextReveal
              lines={[
                { text: "Números organizados," },
                { text: "decisões mais seguras.", className: "italic text-gold-400" },
              ]}
            />
          </h1>

          <M
            as="p"
            d={0.45}
            y={15}
            dur={0.6}
            className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-cream-dim lg:mx-0"
          >
            A GBraz cuida da contabilidade da sua empresa com precisão técnica e
            acompanhamento próximo — avisamos antes do prazo, explicamos antes de você
            perguntar e traduzimos números em decisões.
          </M>

          <M
            d={0.6}
            y={15}
            dur={0.6}
            className="mt-10 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <Button as="a" href="#contato">
              Agende uma conversa
              <ArrowRight size={16} />
            </Button>
            <Button as="a" href="#servicos" variant="secondary">
              Conheça os serviços
            </Button>
          </M>

          <M as="ul" d={0.7} y={15} className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-cream/80">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-500/15 text-gold-400">
                  <Check size={12} strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </M>
        </div>

        <M d={0.75} y={30} dur={0.8} className="relative mx-auto w-full max-w-[520px]">
          <TiltPanel />
        </M>
      </Scope>
    </section>
  );
}

/** Movimento 9 — painel que inclina com o mouse (distância ÷ 25 graus). */
function TiltPanel() {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / 25;
    const y = (e.clientY - r.top - r.height / 2) / 25;
    el.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  }
  function onLeave() {
    if (ref.current) ref.current.style.transform = "rotateY(0deg) rotateX(0deg)";
  }

  const done = OBLIGATIONS.filter((o) => o.done).length;

  return (
    <div className="[perspective:1000px]" onMouseMove={onMove} onMouseLeave={onLeave}>
      {/* brilho atrás do painel */}
      <div
        className="pointer-events-none absolute -inset-10 -z-0 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(198,133,56,0.28), transparent)" }}
        aria-hidden="true"
      />

      <div
        ref={ref}
        className="relative rounded-[1.75rem] border border-cream/10 bg-gradient-to-b from-navy-800/90 to-navy-900/95 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(243,237,224,0.06)] backdrop-blur-xl transition-transform duration-200 ease-linear [transform-style:preserve-3d] sm:p-7"
        role="img"
        aria-label="Ilustração do painel mensal: obrigações do mês entregues e fluxo de caixa acompanhado"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cream-dim">
              Painel do cliente
            </p>
            <p className="mt-1 font-display text-2xl text-cream">Obrigações do mês</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-ok/25 bg-ok/10 px-3 py-1 text-xs font-semibold text-ok">
            <span className="loop-blink h-1.5 w-1.5 rounded-full bg-ok" />
            Em dia
          </span>
        </div>

        <div className="mt-5">
          <div className="flex justify-between text-xs text-cream-dim">
            <span>
              {done} de {OBLIGATIONS.length} concluídas
            </span>
            <span className="tabular-nums">{Math.round((done / OBLIGATIONS.length) * 100)}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-300"
              style={{ width: `${(done / OBLIGATIONS.length) * 100}%` }}
            />
          </div>
        </div>

        <ul className="mt-5 divide-y divide-cream/[0.07] rounded-2xl border border-cream/[0.07] bg-navy-950/40">
          {OBLIGATIONS.map((o) => (
            <li key={o.name} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
              <span className="flex items-center gap-3 text-cream/90">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    o.done ? "bg-ok/15 text-ok" : "border border-gold-400/60"
                  }`}
                >
                  {o.done ? (
                    <Check size={11} strokeWidth={3} />
                  ) : (
                    <span className="loop-blink h-1.5 w-1.5 rounded-full bg-gold-400" />
                  )}
                </span>
                {o.name}
              </span>
              <span className={`text-xs ${o.done ? "text-cream-dim" : "text-gold-300"}`}>{o.status}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-end justify-between gap-6">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cream-dim">
              Fluxo de caixa
            </p>
            <p className="mt-1 text-sm text-cream/80">Acompanhado mês a mês</p>
          </div>
          <div className="flex h-14 items-end gap-1.5" aria-hidden="true">
            {CASHFLOW.map((h, i) => (
              <span
                key={i}
                className={`w-3 rounded-t-[4px] ${
                  i === CASHFLOW.length - 1 ? "bg-gold-400" : "bg-cream/15"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* cartão flutuante do contador responsável */}
      <div className="absolute -bottom-8 -left-4 flex items-center gap-3 rounded-2xl border border-cream/10 bg-navy-950/90 py-2.5 pl-2.5 pr-5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md sm:-left-10">
        <img
          src={contadorPhoto}
          alt=""
          className="h-11 w-11 rounded-xl object-cover object-top"
        />
        <div className="text-left">
          <p className="font-display text-base leading-tight text-cream">Gidelmar Braz</p>
          <p className="text-xs text-cream-dim">Contador responsável</p>
        </div>
      </div>

      <div className="absolute -right-3 -top-5 hidden items-center gap-2 rounded-full border border-gold-500/30 bg-navy-950/90 px-4 py-2 text-xs font-medium text-cream shadow-lg backdrop-blur-md sm:flex">
        <MessageCircle size={14} className="text-gold-400" />
        Retorno em até 1 dia útil
      </div>
    </div>
  );
}
