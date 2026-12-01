"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { site } from "@/data/portfolio";
// CSS Module ko import kiya
import styles from "./Contact.module.css";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    if (!section || !title) return;

    const ctx = gsap.context(() => {
      // .word class ab humare global target ke through select ho jayegi
      const words = title.querySelectorAll(".word");

      gsap.from(words, {
        y: 100,
        opacity: 0,
        rotateZ: 3,
        stagger: 0.08,
        duration: 1.3,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
        },
      });

      gsap.from("[data-contact-fade]", {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const headline = "Let's create something extraordinary";

  return (
    <section id="contact" ref={sectionRef} className={styles.section}>
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        <p data-contact-fade className={styles.label}>
          05 — Contact
        </p>

        <h2 ref={titleRef} className={styles.title}>
          {headline.split(" ").map((word, i) => (
            <span key={i} className="word">
              {word}
            </span>
          ))}
        </h2>

        <p data-contact-fade className={styles.description}>
          Ready to elevate your brand? Drop a line — I typically respond within
          24 hours.
        </p>

        <div data-contact-fade className={styles.buttonWrapper}>
          <MagneticButton href={`mailto:${site.email}`}>
            {site.email}
          </MagneticButton>
        </div>

        <div data-contact-fade className={styles.socialWrapper}>
          {Object.entries(site.social).map(([key, url]) => (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              {key}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}