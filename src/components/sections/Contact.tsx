import type { FormEvent } from "react";
import { Clock, ExternalLink, Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { M, Scope } from "../ui/Motion";

/**
 * Números de WhatsApp do escritório. O primeiro é usado como destino
 * padrão das mensagens enviadas pelo formulário abaixo.
 */
const WHATSAPP_NUMBERS = [
  { label: "(99) 98194-6846", phone: "5599981946846" },
  { label: "(99) 98417-3115", phone: "5599984173115" },
];

const WHATSAPP_DEFAULT_MESSAGE =
  "Olá! Vim pelo site da GBraz Contabilidade e gostaria de mais informações.";

function buildWhatsappLink(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

const CONTACT_INFO = [
  ...WHATSAPP_NUMBERS.map(({ label, phone }) => ({
    icon: FaWhatsapp,
    label,
    href: buildWhatsappLink(phone, WHATSAPP_DEFAULT_MESSAGE),
  })),
  {
    icon: Mail,
    label: "gidelmarbraz@gmail.com",
    href: "mailto:gidelmarbraz@gmail.com",
  },
  { icon: Clock, label: "Seg. a Sex., 8h30 às 18h" },
  { icon: Clock, label: "Sab, 8h30 às 12h" },
];

const MAPS_SHARE_URL = "https://maps.app.goo.gl/kkzqbxeHGniGnnwd9";
const MAPS_ADDRESS_QUERY = "GBraz Contabilidade, Imperatriz - MA";
const OFFICE_LAT = -5.5199533;
const OFFICE_LNG = -47.4880498;

// Se você tiver uma chave da Maps Embed API do Google (grátis, mas exige
// cartão cadastrado no Google Cloud), configure em um arquivo .env:
//   VITE_GOOGLE_MAPS_EMBED_KEY=sua_chave_aqui
// Sem chave configurada, o mapa usa o OpenStreetMap como alternativa —
// 100% gratuito, sem cadastro e sem cartão. O botão "Maps" continua
// levando para o Google Maps de verdade.
const GOOGLE_MAPS_EMBED_KEY = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY as
  | string
  | undefined;

const OFFSET = 0.004;
const OSM_EMBED_URL = `https://www.openstreetmap.org/export/embed.html?bbox=${
  OFFICE_LNG - OFFSET
}%2C${OFFICE_LAT - OFFSET}%2C${OFFICE_LNG + OFFSET}%2C${
  OFFICE_LAT + OFFSET
}&layer=mapnik&marker=${OFFICE_LAT}%2C${OFFICE_LNG}`;

const MAPS_EMBED_URL = GOOGLE_MAPS_EMBED_KEY
  ? `https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_EMBED_KEY}&q=${encodeURIComponent(
      MAPS_ADDRESS_QUERY,
    )}&zoom=16`
  : OSM_EMBED_URL;

export function Contact() {
  return (
    <section id="contato" className="relative bg-navy-900 py-28">
      <Scope className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[0.85fr_1fr] lg:gap-20 lg:px-12">
        <div>
          <SectionHeading
            eyebrow="Contato"
            title={
              <>
                Vamos conversar sobre a contabilidade{" "}
                <span className="italic text-gold-400">do seu negócio.</span>
              </>
            }
            description="Preencha o formulário ou fale direto com o nosso time. Retornamos em até um dia útil."
          />

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {CONTACT_INFO.map(({ icon: Icon, label, href }, i) => (
              <M
                as="li"
                key={label}
                d={0.3 + i * 0.05}
                className={`${label.includes("@") ? "sm:col-span-2" : ""} flex items-center gap-4 rounded-2xl border border-cream/10 bg-navy-950/40 p-4 transition-colors duration-300 hover:border-gold-500/40`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-500/10 text-gold-400">
                  <Icon size={17} />
                </span>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="text-sm text-cream/90 transition-colors hover:text-gold-300"
                  >
                    {label}
                  </a>
                ) : (
                  <span className="text-sm text-cream/90">{label}</span>
                )}
              </M>
            ))}
          </ul>
        </div>

        <M d={0.1} y={30} dur={0.8}>
          <form
            className="relative grid gap-5 overflow-hidden rounded-[2rem] border border-cream/10 bg-gradient-to-b from-navy-800/70 to-navy-950/60 p-7 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] sm:grid-cols-2 lg:p-10"
            onSubmit={handleContactSubmit}
          >
            <div className="col-span-full">
              <p className="font-display text-3xl text-cream">Envie sua mensagem</p>
              <p className="mt-1 text-sm text-cream-dim">
                Ela abre direto no nosso WhatsApp, já preenchida.
              </p>
            </div>
            <Field label="Nome" name="nome" placeholder="Seu nome completo" />
            <Field label="Empresa" name="empresa" placeholder="Nome da empresa" />
            <Field label="E-mail" name="email" type="email" placeholder="voce@empresa.com.br" />
            <Field label="Telefone" name="telefone" type="tel" placeholder="(00) 00000-0000" />
            <label className="col-span-full flex flex-col gap-2 text-sm font-medium text-cream/80">
              Mensagem
              <textarea
                name="mensagem"
                rows={4}
                placeholder="Conte um pouco sobre a sua empresa e o que você precisa"
                className="resize-none rounded-2xl border border-cream/15 bg-navy-950/50 px-4 py-3 text-sm font-normal text-cream transition-colors placeholder:text-cream-dim/50 focus:border-gold-400"
              />
            </label>
            <Button type="submit" className="col-span-full mt-1 justify-center">
              <FaWhatsapp size={17} />
              Enviar pelo WhatsApp
            </Button>
          </form>
        </M>
      </Scope>

      <Scope id="localizacao" className="mx-auto mt-24 max-w-7xl scroll-mt-28 px-6 lg:px-12">
        <SectionHeading
          eyebrow="Localização"
          title="Onde você nos encontra"
          description="Veja no mapa como chegar até o nosso escritório em Imperatriz, MA."
        />

        <M d={0.2} className="relative mt-10 overflow-hidden rounded-[2rem] border border-cream/10 bg-navy-950/40 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
          <div className="relative">
            <a
              href={MAPS_SHARE_URL}
              target="_blank"
              rel="noreferrer"
              className="absolute left-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-navy-950 shadow-md transition-transform hover:-translate-y-0.5"
            >
              Maps
              <ExternalLink size={12} />
            </a>

            <iframe
              title="Localização da GBraz Contabilidade no mapa"
              src={MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 [filter:saturate(0.8)] sm:h-[420px]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-500/10 text-gold-400">
                <MapPin size={17} />
              </span>
              <span className="text-sm text-cream/90">GBraz Contabilidade — Imperatriz, MA</span>
            </div>
            <a
              href={MAPS_SHARE_URL}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300"
            >
              Abrir no Google Maps →
            </a>
          </div>
        </M>
      </Scope>
    </section>
  );
}

function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);
  const nome = String(data.get("nome") ?? "").trim();
  const empresa = String(data.get("empresa") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const telefone = String(data.get("telefone") ?? "").trim();
  const mensagem = String(data.get("mensagem") ?? "").trim();

  const linhas = [
    "Olá! Vim pelo site da G Braz Contabilidade.",
    nome && `Nome: ${nome}`,
    empresa && `Empresa: ${empresa}`,
    email && `E-mail: ${email}`,
    telefone && `Telefone: ${telefone}`,
    mensagem && `Mensagem: ${mensagem}`,
  ].filter(Boolean);

  // Destino padrão do formulário: primeiro número de WhatsApp da lista acima.
  const destino = WHATSAPP_NUMBERS[0].phone;
  const link = buildWhatsappLink(destino, linhas.join("\n"));

  window.open(link, "_blank", "noopener,noreferrer");
  form.reset();
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-cream/80">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="rounded-2xl border border-cream/15 bg-navy-950/50 px-4 py-3 text-sm font-normal text-cream transition-colors placeholder:text-cream-dim/50 focus:border-gold-400"
      />
    </label>
  );
}
