"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/portfolio";
import styles from "./Work.module.css";

gsap.registerPlugin(ScrollTrigger);

export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");

      // Horizontal pinned portfolio on desktop; natural vertical flow on mobile.
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 48);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.set(track, { clearProps: "transform" });
      });

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 35, opacity: 0.65, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              containerAnimation: undefined,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
            delay: index * 0.04,
          }
        );
      });

      ScrollTrigger.refresh();

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className={styles.section}>
      <div className={styles.headerWrapper}>
        <div className={styles.headerContainer}>
          <SectionHeading
            label="02 — Selected Work"
            title="Projects that define excellence"
          />
        </div>
      </div>

      <div ref={trackRef} className={styles.track}>
        {projects.map((project) => (
          <article
            key={project.id}
            data-card
            className={styles.card}
            style={{ backgroundColor: project.color }}
          >
            <div className={styles.cardOverlay} />

            <div className={styles.cardContent}>
              <div className={styles.cardMeta}>
                <span className={styles.metaId}>{project.id}</span>
                <span className={styles.metaYear}>{project.year}</span>
              </div>

              <div>
                <p className={styles.category}>{project.category}</p>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>

                <div className={styles.tagWrapper}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.cardGlow} />
          </article>
        ))}
      </div>
    </section>
  );
}
