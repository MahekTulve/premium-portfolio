"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/Stagger/Stagger";
import styles from "./Services.module.css";

const SERVICES = [
  {
    icon: "◆",
    title: "UI/UX Design",
    desc: "Immersive interfaces crafted with precision, emotion, and conversion-focused clarity.",
  },
  {
    icon: "◇",
    title: "3D & Motion",
    desc: "Cinematic 3D visuals and motion systems that define luxury in every frame.",
  },
  {
    icon: "○",
    title: "Digital Marketing",
    desc: "Data-driven campaigns that amplify presence and deliver measurable impact.",
  },
  {
    icon: "△",
    title: "Branding",
    desc: "Distinct identity systems that position your brand among the extraordinary.",
  },
] as const;

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <Reveal direction="up">
          <span className="sectionLabel">What we do</span>
        </Reveal>
        <Reveal direction="blur" delay={0.1}>
          <h2 className={`sectionTitle ${styles.headline}`}>
            Creative Thinking. Digital Excellence.
            <br />
            <span className="goldText">Measurable Impact.</span>
          </h2>
        </Reveal>

        <StaggerContainer className={styles.grid}>
          {SERVICES.map((service) => (
            <StaggerItem key={service.title}>
              <motion.article
                className={styles.card}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className={styles.icon}>{service.icon}</span>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.desc}</p>
                <a href="#work" className={styles.link}>
                  Explore →
                </a>
                <div className={styles.cardGlow} />
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
