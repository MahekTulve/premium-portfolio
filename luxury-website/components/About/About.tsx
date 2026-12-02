"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "@/components/Reveal/Reveal";
import styles from "./About.module.css";

const VALUES = [
  "Innovation with intention",
  "Craftsmanship in every pixel",
  "Partnership beyond delivery",
  "Results that speak luxury",
] as const;

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const earthY = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section id="about" className={styles.section} ref={ref}>
      <motion.div className={styles.earth} style={{ y: earthY }} aria-hidden>
        <div className={styles.earthSphere} />
      </motion.div>

      <div className={`container ${styles.grid}`}>
        <Reveal direction="left" className={styles.imageCol}>
          <motion.div className={styles.imageWrap} style={{ y: imageY }}>
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80"
              alt="Luxury creative studio interior"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.image}
            />
            <div className={styles.imageFrame} />
          </motion.div>
        </Reveal>

        <div className={styles.content}>
          <Reveal direction="right">
            <span className="sectionLabel">About Aviora</span>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <h2 className={`sectionTitle ${styles.title}`}>
              Where Innovation
              <br />
              <span className="goldText">Meets Purpose</span>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.2}>
            <p className={styles.desc}>
              AVIORA is a luxury creative studio at the intersection of design,
              technology, and strategy. We partner with ambitious brands to
              build experiences that resonate, convert, and endure.
            </p>
          </Reveal>

          <ul className={styles.values}>
            {VALUES.map((value, i) => (
              <Reveal key={value} direction="right" delay={0.25 + i * 0.08}>
                <li className={styles.valueItem}>
                  <span className={styles.check}>✓</span>
                  {value}
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal direction="up" delay={0.5}>
            <motion.a
              href="#about"
              className={styles.btn}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Our Story
            </motion.a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
