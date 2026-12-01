"use client";

import { motion, Variants } from "framer-motion";
import styles from "./About.module.css";

const skills = [
  {
    icon: "</>",
    title: "Development",
    description: "Clean & Scalable Code",
  },
  {
    icon: "▱",
    title: "Design",
    description: "Modern & User-Centric",
  },
  {
    icon: "▷",
    title: "Motion",
    description: "Smooth & Interactive",
  },
  {
    icon: "♧",
    title: "Optimization",
    description: "Fast, Responsive & SEO Friendly",
  },
];

const stats = [
  { number: "20+", label: "PROJECTS", subLabel: "DELIVERED" },
  { number: "3+", label: "YEARS OF", subLabel: "PRACTICE" },
  { number: "100%", label: "CLIENT", subLabel: "FOCUS" },
];

// Animation Variants with explicit Types & const assertions
const containerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.25, 0.1, 0.25, 1] as const // <--- Yeh fix hai
    },
  },
};

const imageVariant: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function AboutSection() {
  return (
    <section className={styles.aboutSection} id="about">
      <motion.div
        className={styles.container}
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Visual Column / Image / Signature */}
        <motion.div className={styles.visualColumn} variants={imageVariant}>
          <div className={styles.signature}>Mahek.</div>
        </motion.div>

        <div className={styles.contentColumn}>
          <div className={styles.mainContent}>
            
            {/* About Text */}
            <motion.div className={styles.aboutText} variants={itemVariant}>
              <span className={styles.sectionNumber}>
                <span>01 — </span>ABOUT ME
              </span>

              <h1>
                Web Developer &
                <span>Digital Creator.</span>
              </h1>

              <p>
                I design and develop modern, high-performance websites
                that blend aesthetics, interactivity, and a smooth user
                experience.
              </p>

              <p>
                With a strong eye for design and detail, I turn ideas into
                responsive, animated, and meaningful digital experiences
                using modern web technologies.
              </p>
            </motion.div>

            {/* Skills */}
            <motion.div className={styles.skillsColumn} variants={containerVariant}>
              {skills.map((skill, index) => (
                <motion.div
                  className={styles.skillItem}
                  key={index}
                  variants={itemVariant}
                >
                  <div className={styles.skillIcon}>{skill.icon}</div>

                  <div className={styles.skillInfo}>
                    <h3>{skill.title}</h3>
                    <p>{skill.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Statistics */}
          <motion.div className={styles.statsContainer} variants={containerVariant}>
            {stats.map((stat, index) => (
              <motion.div
                className={styles.statItem}
                key={index}
                variants={itemVariant}
              >
                <h2>{stat.number}</h2>
                <span>{stat.label}</span>
                <span>{stat.subLabel}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}