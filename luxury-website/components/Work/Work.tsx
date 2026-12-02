"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/Stagger/Stagger";
import styles from "./Work.module.css";

const FEATURED = {
  title: "SONORO",
  category: "Product · 3D",
  image:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80",
} as const;

const PROJECTS = [
  {
    title: "Aurum Estate",
    category: "Real Estate",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    title: "Nexora Web",
    category: "Web Experience",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    title: "Velis Mobile",
    category: "Mobile App",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
  },
  {
    title: "Luxe Identity",
    category: "Brand Identity",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
  },
] as const;

export default function Work() {
  return (
    <section id="work" className={styles.section}>
      <div className="container">
        <div className={styles.headerRow}>
          <Reveal direction="left">
            <span className="sectionLabel">Portfolio</span>
            <h2 className="sectionTitle">
              Crafting Digital
              <br />
              <span className="goldText">Masterpieces</span>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.15}>
            <a href="#work" className={styles.viewAll}>
              View All Projects →
            </a>
          </Reveal>
        </div>

        <Reveal direction="scale" delay={0.2}>
          <motion.article
            className={styles.featured}
            whileHover="hover"
            initial="rest"
          >
            <div className={styles.featuredImage}>
              <motion.div
                className={styles.imageInner}
                variants={{
                  rest: { scale: 1 },
                  hover: { scale: 1.06 },
                }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={FEATURED.image}
                  alt={FEATURED.title}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1280px"
                />
              </motion.div>
              <div className={styles.featuredOverlay} />
            </div>
            <div className={styles.featuredContent}>
              <span className={styles.category}>{FEATURED.category}</span>
              <h3 className={styles.featuredTitle}>{FEATURED.title}</h3>
              <a href="#work" className={styles.caseLink}>
                View Case Study →
              </a>
            </div>
          </motion.article>
        </Reveal>

        <StaggerContainer className={styles.grid} delay={0.1}>
          {PROJECTS.map((project) => (
            <StaggerItem key={project.title}>
              <motion.article
                className={styles.card}
                whileHover="hover"
                initial="rest"
              >
                <div className={styles.cardImage}>
                  <motion.div
                    className={styles.imageInner}
                    variants={{
                      rest: { scale: 1 },
                      hover: { scale: 1.08 },
                    }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </motion.div>
                  <div className={styles.cardOverlay} />
                </div>
                <div className={styles.cardContent}>
                  <span className={styles.category}>{project.category}</span>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <span className={styles.caseLink}>View Case Study →</span>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
