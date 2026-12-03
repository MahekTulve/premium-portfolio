"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
};

export function MagneticButton({
  children,
  href,
  className = "",
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0, 0)";
  };

  const base =
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-gold/30 bg-transparent px-8 py-4 text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.15em] sm:tracking-[0.2em] text-cream transition-colors duration-500 hover:border-gold hover:text-gold";

  const inner = (
    <>
      <span className="absolute inset-0 scale-0 rounded-full bg-gold/10 transition-transform duration-500 group-hover:scale-100" />
      <span className="relative z-10">{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${className}`}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileTap={{ scale: 0.97 }}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      className={`${base} ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
    >
      {inner}
    </motion.button>
  );
}
