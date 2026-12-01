"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type SectionHeadingProps = {
  label: string;
  title: string;
  align?: "left" | "center";
};

export function SectionHeading({
  label,
  title,
  align = "left",
}: SectionHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-reveal]"), {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={ref}
      className={`mb-16 md:mb-5 ${align === "center" ? "text-center" : ""}`}
    >
      <p
        data-reveal
        className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-gold"
      >
        {label}
      </p>
      <h2
        data-reveal
        className="font-display text-4xl font-light leading-[1.1] tracking-tight text-cream md:text-6xl lg:text-7xl"
      >
        {title}
      </h2>
    </header>
  );
}
