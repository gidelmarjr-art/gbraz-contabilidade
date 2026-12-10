import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { LogoMark } from "../ui/LogoMark";
import { Button } from "../ui/Button";
import { EASE_OUT } from "../ui/easing";

const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Sobre", href: "#sobre" },
  { label: "Como funciona", href: "#processo" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

type PillState = { left: number; width: number; anim: boolean } | null;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pill, setPill] = useState<PillState>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Movimento 5 — a pílula só desliza entre itens; na primeira entrada aparece na hora.
  function enter(e: MouseEvent<HTMLAnchorElement>) {
    const el = e.currentTarget;
    setPill((p) => ({ left: el.offsetLeft, width: el.offsetWidth, anim: p !== null }));
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full py-2.5 pl-5 pr-2.5 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border border-cream/10 bg-navy-950/75 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            : "border border-transparent bg-transparent"
        }`}
        aria-label="Principal"
      >
        <a href="#hero" aria-label="G Braz Contabilidade — início">
          <LogoMark />
        </a>

        <ul
          className="relative hidden items-center text-sm font-medium text-cream/75 lg:flex"
          onMouseLeave={() => setPill(null)}
        >
          {pill && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 rounded-full bg-cream/[0.07]"
              initial={false}
              animate={{ left: pill.left, width: pill.width }}
              transition={
                pill.anim ? { type: "spring", stiffness: 250, damping: 30, mass: 1 } : { duration: 0 }
              }
            />
          )}
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                className="relative z-10 block rounded-full px-4 py-2 transition-colors hover:text-cream"
                href={link.href}
                onMouseEnter={enter}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button as="a" href="#contato" className="py-2.5">
            Fale com a gente
            <ArrowRight size={15} />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-cream lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu size={22} />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-navy-950 px-6 py-5 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between">
              <LogoMark />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center text-cream"
                aria-label="Fechar menu"
              >
                <X size={24} />
              </button>
            </div>
            <ul className="mt-14 flex flex-col gap-7 font-display text-3xl text-cream">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.05 + i * 0.05 }}
                >
                  <a onClick={() => setMenuOpen(false)} href={link.href}>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <Button
              as="a"
              href="#contato"
              onClick={() => setMenuOpen(false)}
              className="mt-auto w-full justify-center"
            >
              Fale com a gente
              <ArrowRight size={15} />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
