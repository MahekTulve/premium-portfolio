
"use client";

import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

export function Hero() {
  const [videoReady, setVideoReady] = useState(false);
  const [minimumTimePassed, setMinimumTimePassed] = useState(false);

  // Minimum 3 seconds
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMinimumTimePassed(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  // Wait for video and minimum duration
  const isLoading = !videoReady || !minimumTimePassed;

  return (
    <section className={styles.section}>

      {/* Background Video */}
      <video
        className={styles.photoctn}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        onError={() => setVideoReady(true)}
      >
        <source src="/videos/Hero.webm" type="video/webm" />
      </video>

      {/* Luxury Editorial Preloader */}
      <div
        className={`${styles.preloader} ${
          !isLoading ? styles.preloaderExit : ""
        }`}
        aria-hidden={!isLoading}
      >

        {/* Background Lights */}
        <div className={styles.ambientLight}></div>
        <div className={styles.ambientLightTwo}></div>

        {/* Top Information */}
        <div className={styles.preloaderTop}>
          <span>PORTFOLIO</span>
          <span>2026 — INDIA</span>
        </div>

        {/* Main Reveal */}
        <div className={styles.revealContent}>

          <div className={styles.preloaderEyebrow}>
            <span className={styles.eyebrowLine}></span>
            <span>CREATIVE DEVELOPER</span>
            <span className={styles.eyebrowLine}></span>
          </div>

          <div className={styles.nameReveal}>
            <h1 className={styles.nameText}>
              MAHEK<span className={styles.nameDot}>.</span>
            </h1>

            <div className={styles.goldSweep}></div>
          </div>

          <div className={styles.nameUnderline}>
            <span></span>
          </div>

          <p className={styles.preloaderDescription}>
            DESIGN <i>—</i> DEVELOP <i>—</i> DEPLOY
          </p>

        </div>

        {/* Bottom Information */}
        <div className={styles.preloaderBottom}>

          <div className={styles.loadingText}>
            <span>CRAFTING DIGITAL EXPERIENCES</span>
            <span className={styles.loadingDots}>
              <i></i>
              <i></i>
              <i></i>
            </span>
          </div>

          <div className={styles.progressTrack}>
            <div className={styles.progressBar}></div>
          </div>

          <div className={styles.bottomMeta}>
            <span>CREATIVITY IN MOTION</span>
            <span>MAHEK TULVE © 2026</span>
          </div>

        </div>

      </div>

      {/* Original Hero Background Glow */}
      <div className={styles.bottomGlow}></div>

    </section>
  );
}
