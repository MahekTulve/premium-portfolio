"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/Stagger/Stagger";
import { useCountUp } from "@/hooks/useCountUp";
import styles from "./Stats.module.css";

const STATS = [
  { value: "250+", label: "Projects Delivered", icon: "✦" },
  { value: "98%", label: "Client Satisfaction", icon: "◈" },
  { value: "15+", label: "Years Experience", icon: "◇" },
  { value: "40+", label: "Global Awards", icon: "△" },
  { value: "120+", label: "Brand Partners", icon: "○" },
] as const;

interface StatItemProps {
  value: string;
  label: string;
  icon: string;
}

function StatItem({ value, label, icon }: StatItemProps) {
  const { ref, display } = useCountUp(value, 2200);

  return (
    <article className={styles.item} ref={ref}>
      <span className={styles.icon}>{icon}</span>
      <motion.span
        className={styles.value}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {display}
      </motion.span>
      <span className={styles.label}>{label}</span>
    </article>
  );
}

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className="container">
        <StaggerContainer className={styles.grid}>
          {STATS.map((stat) => (
            <StaggerItem key={stat.label}>
              <StatItem {...stat} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
      <Reveal direction="scale">
        <div className={styles.line} />
      </Reveal>
    </section>
  );
}
