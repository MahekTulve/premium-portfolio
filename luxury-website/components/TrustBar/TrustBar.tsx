"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal/Reveal";
import styles from "./TrustBar.module.css";

const BRANDS = [
  "LUXORA",
  "NOVENTIA",
  "ELEVARE",
  "SONORO",
  "AURUM",
  "VELLIS",
] as const;

export default function TrustBar() {
  return (
    <section className={styles.section} aria-label="Trusted by">
      <div className="container">
        <Reveal direction="blur">
          <p className={styles.label}>Trusted by industry leaders</p>
        </Reveal>
      </div>
      <div className={styles.marqueeWrap}>
        <motion.div
          className={styles.track}
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[...BRANDS, ...BRANDS, ...BRANDS].map((brand, i) => (
            <span key={`${brand}-${i}`} className={styles.brand}>
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
