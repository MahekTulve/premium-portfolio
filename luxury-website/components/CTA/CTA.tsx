"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "@/components/Reveal/Reveal";
import styles from "./CTA.module.css";

export default function CTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const letterY = useTransform(scrollYProgress, [0, 1], ["5%", "-12%"]);

  return (
    <section id="contact" className={styles.section} ref={ref}>
      <motion.div className={styles.bg} style={{ y: bgY }}>
        <Image
          src="https://images.unsplash.com/photo-1509316785289-0257555c55c8?w=1920&q=80"
          alt="Desert landscape"
          fill
          sizes="100vw"
          className={styles.bgImage}
        />
        <div className={styles.bgOverlay} />
      </motion.div>

      <div className={`container ${styles.inner}`}>
        <motion.div className={styles.sculpture} style={{ y: letterY }}>
          <span className={styles.letter}>A</span>
        </motion.div>

        <div className={styles.content}>
          <Reveal direction="blur">
            <h2 className={styles.title}>
              Ready to Elevate
              <br />
              <span className="goldText">Your Brand?</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <p className={styles.sub}>
              Let&apos;s craft something extraordinary together.
            </p>
          </Reveal>
          <Reveal direction="up" delay={0.35}>
            <motion.a
              href="mailto:hello@aviora.studio"
              className={styles.btn}
              whileHover={{
                scale: 1.04,
                boxShadow: "0 12px 48px rgba(201,169,98,0.4)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              Let&apos;s Build Something Great
            </motion.a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
