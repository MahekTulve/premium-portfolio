"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "@/components/Reveal/Reveal";
import styles from "./Hero.module.css";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const sculptureY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -80]);

  return (
    <section id="home" className={styles.hero} ref={ref}>
      <motion.div className={styles.bg} style={{ y: bgY }}>
        <Image
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80"
          alt="Atmospheric mountain landscape"
          fill
          priority
          className={styles.bgImage}
          sizes="100vw"
        />
        <div className={styles.bgOverlay} />
      </motion.div>

      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.content}
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <Reveal direction="blur" delay={0.2}>
            <p className={styles.tag}>
              Design <span>•</span> 3D <span>•</span> Digital Marketing
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.35} duration={1.1}>
            <h1 className={styles.title}>
              Designing Experiences.
              <br />
              <span className="goldText">Building Brands.</span>
            </h1>
          </Reveal>

          <Reveal direction="up" delay={0.5}>
            <p className={styles.subtext}>
              We craft immersive digital worlds where luxury meets precision —
              elevating visionary brands through design, motion, and measurable
              growth.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.65}>
            <div className={styles.actions}>
              <motion.a
                href="#work"
                className={styles.btnPrimary}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 8px 40px rgba(201,169,98,0.35)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Our Work
              </motion.a>
              <motion.a
                href="#services"
                className={styles.btnOutline}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Our Services
              </motion.a>
            </div>
          </Reveal>
        </motion.div>

        <motion.div className={styles.visual} style={{ y: sculptureY }}>
          <motion.div className={styles.ring} style={{ rotate: ringRotate }} />
          <div className={styles.sculpture}>
            <span className={styles.sculptureLetter}>A</span>
            <div className={styles.rock} />
          </div>
          <div className={styles.glowOrb} />
        </motion.div>
      </div>

      <motion.div
        className={styles.scrollHint}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>Scroll to Discover</span>
        <div className={styles.mouse}>
          <motion.div
            className={styles.wheel}
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
