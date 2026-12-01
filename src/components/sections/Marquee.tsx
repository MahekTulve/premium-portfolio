"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { marqueeItems } from "@/data/portfolio";
// CSS Module ko import kiya
import styles from "./Marquee.module.css";

export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 25,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, []);

  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section className={styles.section}>
      <div ref={trackRef} className={styles.track}>
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className={styles.item}>
            {item}
            <span className={styles.star}>✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}