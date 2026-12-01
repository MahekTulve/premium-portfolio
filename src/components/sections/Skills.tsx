"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/data/portfolio";
import styles from "./Skills.module.css";

gsap.registerPlugin(ScrollTrigger);

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    const ctx = gsap.context(() => {
      const items = container.querySelectorAll("[data-skill-item]");

      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className={styles.section}>
      {/* Background Ambient Glow */}
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        <div className={styles.topbar}>
          <span className={styles.sectionNumber}>03 - EXPERTISE</span>
          <span>CAPABILITIES & STACK</span>
        </div>

        <div className={styles.mainLayout}>
          {/* Left Intro Block */}
          <div className={styles.intro}>
            <SectionHeading
              label="BEHIND THE WORK"
              title="Skills that shape digital ideas."
            />

            <p className={styles.description}>
              A seamless blend of frontend engineering, performance optimization,
              and motion design—turning complex requirements into elegant,
              interactive web experiences.
            </p>

            <div className={styles.counterBox}>
              <span className={styles.countNumber}>
                {String(skills.length).padStart(2, "0")}
              </span>
              <div>
                <span className={styles.countLabel}>CORE COMPETENCIES</span>
                <span className={styles.countSub}>AND GROWING</span>
              </div>
            </div>
          </div>

          {/* Right Fluid Flow List (NO CARDS) */}
          <div className={styles.flowWrapper}>
            <div className={styles.flowHeader}>
              <span className={styles.flowLabel}>THE TOOLKIT STREAM</span>
              <span className={styles.flowCount}>[ 01 — {String(skills.length).padStart(2, "0")} ]</span>
            </div>

            <div ref={containerRef} className={styles.skillStream}>
              {skills.map((skill, index) => (
                <div
                  key={skill}
                  data-skill-item
                  className={`${styles.skillPill} ${
                    index === 0 ? styles.featuredPill : ""
                  }`}
                >
                  <span className={styles.indexNum}>
                    /{(index + 1).toString().padStart(2, "0")}
                  </span>
                  <span className={styles.skillText}>{skill}</span>
                  <span className={styles.pillDot} />
                </div>
              ))}
            </div>

            <div className={styles.flowFooter}>
              <span>PRECISION IN EVERY LINE OF CODE</span>
              <span className={styles.goldSymbol}>✦</span>
            </div>
          </div>
        </div>

        <div className={styles.bottomLine}>
          <span>DESIGN · DEVELOP · DEPLOY</span>
          <span>03 / 03</span>
        </div>
      </div>
    </section>
  );
}