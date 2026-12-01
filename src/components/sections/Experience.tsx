
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/data/portfolio";
import styles from "./Experience.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(
        `.${styles.experienceRow}`
      );

      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { y: 55, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      gsap.fromTo(
        `.${styles.timelineProgress}`,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className={styles.experience}
      id="experience"
      ref={sectionRef}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.eyebrow}>
            <span className={styles.headerLine} />
            04 / EXPERIENCE
          </div>

          <div className={styles.headingWrap}>
            <h2>
              The path
              <br />
              <span>so far.</span>
            </h2>

            <p>
              Every experience adds a new perspective.
              <br />
              Here&apos;s a glimpse of my professional journey.
            </p>
          </div>
        </div>

        <div className={styles.timeline}>
          <div className={styles.timelineTrack}>
            <span className={styles.timelineProgress} />
          </div>

          {experience.map((item, index) => (
            <article
              className={styles.experienceRow}
              key={`${item.company}-${item.period}-${index}`}
            >
              <div className={styles.year}>
                <span>{item.period}</span>
                <span className={styles.entryNumber}>
                  0{index + 1}
                </span>
              </div>

              <div className={styles.marker}>
                <span />
              </div>

              <div className={styles.details}>
                <div className={styles.roleTop}>
                  <span className={styles.company}>
                    {item.company}
                  </span>

                  {item.period.includes("Present") && (
                    <span className={styles.current}>
                      CURRENT
                    </span>
                  )}
                </div>

                <h3>{item.role}</h3>

                <p>{item.description}</p>
              </div>

              <span className={styles.backgroundNumber}>
                0{index + 1}
              </span>
            </article>
          ))}
        </div>

        <div className={styles.footer}>
          <span>MORE TO COME</span>
          <span className={styles.footerLine} />
          <span>2026 — BEYOND</span>
        </div>
      </div>
    </section>
  );
}
