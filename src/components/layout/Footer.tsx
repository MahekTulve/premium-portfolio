"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/data/portfolio";
// CSS Module ko import kiya
import styles from "./Footer.module.css";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.from(el, {
      opacity: 0,
      y: 30,
      scrollTrigger: {
        trigger: el,
        start: "top 95%",
      },
    });
  }, []);

  return (
    <footer ref={ref} className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.text}>
          © {new Date().getFullYear()} {site.name}. <br className={styles.onlyMobile} /> Crafted with precision.
        </p>
        <p className={styles.text}>
          Premium Portfolio · Next.js
        </p>
      </div>
    </footer>
  );
}