"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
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
          { y: 30, opacity: 0.6, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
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
        {projects.map((project) => {
          const images =
            project.images && project.images.length > 0
              ? project.images
              : ["/images/placeholder.jpg", "/images/placeholder.jpg", "/images/placeholder.jpg"];

          const mainImg = images[0];
          const thumbImgs = images.slice(1, 3);

          return (
            <a
              key={project.id}
              href={project.link || `#${project.id}`}
              target="_blank"
              rel="noopener noreferrer"
              data-card
              className={styles.card}
              style={{ backgroundColor: project.color }}
            >
              {/* Compact Bento Image Grid */}
              <div className={styles.imageGrid}>
                <div className={styles.mainImgBox}>
                  <Image
                    src={mainImg}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className={styles.projectImage}
                  />
                </div>
                <div className={styles.thumbColumn}>
                  {thumbImgs.map((imgSrc, idx) => (
                    <div key={idx} className={styles.thumbImgBox}>
                      <Image
                        src={imgSrc}
                        alt={`${project.title} preview ${idx + 1}`}
                        fill
                        sizes="(max-width: 768px) 25vw, 12vw"
                        className={styles.projectImage}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Body Content */}
              <div className={styles.cardBody}>
                <div>
                  <div className={styles.cardHeader}>
                    <span className={styles.metaId}>{project.id}</span>
                    <span className={styles.category}>{project.category}</span>
                  </div>

                  <div className={styles.titleRow}>
                    <h3 className={styles.title}>{project.title}</h3>
                    <span className={styles.externalIcon}>↗</span>
                  </div>

                  <p className={styles.description}>{project.description}</p>
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.tagWrapper}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className={styles.metaYear}>{project.year}</span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}