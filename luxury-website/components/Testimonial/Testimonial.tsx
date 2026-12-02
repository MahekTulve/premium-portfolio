"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Reveal from "@/components/Reveal/Reveal";
import styles from "./Testimonial.module.css";

export default function Testimonial() {
  return (
    <section id="insights" className={styles.section}>
      <div className="container">
        <Reveal direction="blur">
          <span className="sectionLabel">Testimonials</span>
          <h2 className={`sectionTitle ${styles.title}`}>
            Real Stories.
            <span className="goldText"> Real Results.</span>
          </h2>
        </Reveal>

        <Reveal direction="scale" delay={0.15}>
          <motion.blockquote
            className={styles.quoteBlock}
            whileInView={{ scale: [0.98, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.mark}>&ldquo;</span>
            <p className={styles.quote}>
              AVIORA transformed our brand presence with an elegance we never
              thought possible. Their team delivered a world-class digital
              experience that elevated us into a new market tier — and the
              results followed.
            </p>
            <footer className={styles.author}>
              <div className={styles.avatar}>
                <Image
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80"
                  alt="Richard Miles"
                  width={56}
                  height={56}
                />
              </div>
              <div>
                <cite className={styles.name}>Richard Miles</cite>
                <span className={styles.role}>CEO, Luxora Group</span>
              </div>
            </footer>
          </motion.blockquote>
        </Reveal>
      </div>
    </section>
  );
}
