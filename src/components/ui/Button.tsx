"use client";

import { motion } from "framer-motion";

type Variant = "coral" | "mint" | "ghost" | "white";

const styles: Record<Variant, string> = {
  coral: "bg-coral text-white shadow-[0_10px_24px_-10px_rgb(232_99_74/0.8)] hover:bg-coral-deep",
  mint: "bg-mint text-ink shadow-[0_10px_24px_-10px_rgb(63_174_145/0.8)] hover:bg-[#55c2a5]",
  white: "bg-white text-ink shadow-soft hover:bg-cream",
  ghost: "bg-transparent text-ink ring-2 ring-ink/15 hover:ring-ink/30 hover:bg-white/60",
};

type Props = {
  href: string;
  variant?: Variant;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  ariaLabel?: string;
};

/**
 * Кнопка-ссылка с «squash & stretch»: при наведении слегка поднимается (anticipation),
 * при нажатии — сплющивается и пружинисто возвращается (follow through).
 * Минимальная высота 48px — удобная цель для пальца (закон Фиттса).
 */
export function Button({ href, variant = "coral", external, className = "", children, onClick, ariaLabel }: Props) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      whileHover={{ y: -3 }}
      whileTap={{ scaleX: 1.06, scaleY: 0.9, y: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 17 }}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-extrabold transition-colors duration-200 select-none ${styles[variant]} ${className}`}
    >
      {children}
    </motion.a>
  );
}
