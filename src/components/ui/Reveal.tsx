import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT } from "./easing";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

/**
 * Entrada ao rolar para blocos isolados (fora de um <Scope>):
 * 20 px, 500 ms, easeOut, dispara com 20% visível, uma vez só.
 */
export function Reveal({ children, delay = 0, className, y = 20 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
