"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { site } from "@/data/portfolio";
import styles from "./Contact.module.css";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string>("");

  // Live India Standard Time (IST) Clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setIstTime(formatter.format(now));
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  // GSAP Scroll & Reveal Animations
  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    if (!section || !title) return;

    const ctx = gsap.context(() => {
      const words = title.querySelectorAll(".word");

      gsap.from(words, {
        y: 85,
        opacity: 0,
        rotateZ: 2.5,
        stagger: 0.07,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
        },
      });

      gsap.from("[data-contact-fade]", {
        y: 35,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 65%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const headline = "Let's create something extraordinary";

  return (
    <section id="contact" ref={sectionRef} className={styles.section}>
      {/* Ambient Background Glow & Subtle Grid */}
      <div className={styles.bgGlow} />
      <div className={styles.gridOverlay} />

      <div className={styles.container}>
        {/* Top Metadata Bar */}
        <div data-contact-fade className={styles.topBar}>
          <span className={styles.label}>05 — Contact</span>
          <div className={styles.statusBadge}>
            <span className={styles.statusDot} />
            <span>Available for Projects</span>
          </div>
        </div>

        {/* Main Split Layout */}
        <div className={styles.splitGrid}>
          {/* Left Column: Editorial Headline & Copy */}
          <div className={styles.leftCol}>
            <h2 ref={titleRef} className={styles.title}>
              {headline.split(" ").map((word, i) => (
                <span key={i} className="word">
                  {word}
                </span>
              ))}
            </h2>

            <p data-contact-fade className={styles.description}>
              {site.tagline}. Whether you need a sleek React web application, an
              interactive UI, or a complete digital overhaul — drop a line.
            </p>

            <div data-contact-fade className={styles.ctaGroup}>
              <MagneticButton href={`mailto:${site.email}`}>
                Start a Conversation ↗
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Interactive Contact Card */}
          <div data-contact-fade className={styles.rightCol}>
            <div className={styles.glassCard}>
              <div className={styles.cardRow}>
                <span className={styles.cardMeta}>Direct Email</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={styles.copyBtn}
                  aria-label="Copy email address"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>

              <a href={`mailto:${site.email}`} className={styles.emailDisplay}>
                {site.email}
              </a>

              <div className={styles.divider} />

              <div className={styles.infoGrid}>
                <div>
                  <span className={styles.cardMeta}>Base & Timezone</span>
                  <p className={styles.infoValue}>
                    {site.location} {istTime && `• ${istTime} IST`}
                  </p>
                </div>
                <div>
                  <span className={styles.cardMeta}>Response Time</span>
                  <p className={styles.infoValue}>Within 24 Hours</p>
                </div>
              </div>

              <div className={styles.divider} />

              <div>
                <span className={styles.cardMeta}>Social Channels</span>
                <div className={styles.socialGrid}>
                  {Object.entries(site.social).map(([key, url]) => (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialPill}
                    >
                      <span>{key}</span>
                      <span className={styles.arrow}>↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Giant Editorial Signature */}
        <div data-contact-fade className={styles.bottomSignature}>
          <div className={styles.watermarkName}>{site.name}</div>
          <div className={styles.footerBar}>
            <span>
              © {new Date().getFullYear()} {site.name}
            </span>
            <span>{site.title}</span>
          </div>
        </div>
      </div>
    </section>
  );
}