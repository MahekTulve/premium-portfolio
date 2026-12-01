"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/data/portfolio";
// CSS Module ko import kiya
import styles from "./Skills.module.css";

gsap.registerPlugin(ScrollTrigger);

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;

    const ctx = gsap.context(() => {
      const items = list.querySelectorAll("[data-skill]");

      gsap.from(items, {
        x: -80,
        opacity: 0,
        stagger: 0.06,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: list,
          start: "top 75%",
        },
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <SectionHeading label="03 — Expertise" title="Tools of the craft" />

        <ul ref={listRef} className={styles.list}>
          {skills.map((skill, i) => (
            <li key={skill} data-skill className={styles.listItem}>
              <span className={styles.skillIndex}>
                {String(i + 1).padStart(2, "0")}
              </span>
              
              <span className={styles.skillName}>
                {skill}
              </span>
              
              <span className={styles.skillMastery}>
                Mastery
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}