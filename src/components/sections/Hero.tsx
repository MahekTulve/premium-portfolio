"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { site } from "@/data/portfolio";
// CSS Module import kiya
import styles from "./Hero.module.css";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const glow = glowRef.current;
    if (!section || !title || !glow) return;

    // Custom module class se query selector badla (.char -> styles.char)
    const chars = title.querySelectorAll(`.${styles.char}`);
    gsap.from(chars, {
      y: 120,
      opacity: 0,
      rotateX: -40,
      stagger: 0.04,
      duration: 1.4,
      ease: "power4.out",
      delay: 0.5,
    });

    gsap.from("[data-hero-fade]", {
      y: 40,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      delay: 1.2,
      ease: "power3.out",
    });

    gsap.to(glow, {
      scale: 1.3,
      opacity: 0.6,
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    gsap.to(title, {
      y: -120,
      opacity: 0.3,
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "80% top",
        scrub: 1.2,
      },
    });
  }, []);

  const splitText = (text: string) =>
    text.split("").map((char, i) => (
      <span
        key={`${char}-${i}`}
        className={`${styles.char}`}
        style={{ transformOrigin: "bottom center" }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));

  return (
    <section ref={sectionRef} className={styles.section}>
      <video
        className={styles.photoctn}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/videos/Hero.webm" type="video/webm" />
      </video>
      

      {/* <motion.div
        data-hero-fade
        className={styles.scrollIndicator}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className={styles.scrollText}>Scroll</span>
        <span className={styles.scrollLine} />
      </motion.div> */}
    </section>
  );
}