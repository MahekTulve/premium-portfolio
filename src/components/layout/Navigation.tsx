"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Navigation.module.css";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroHeight = 500;

      if (currentScrollY > heroHeight) {
        setVisible(true);
        setScrolled(true);
      } else {
        setVisible(false);
        setScrolled(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.3,
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    links.forEach((link) => {
      const element = document.querySelector(link.href);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        ref={headerRef}
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${
          visible ? styles.visible : ""
        }`}
      >
        <nav className={styles.navContainer}>
          <a href="#" className={styles.logo} aria-label="Homepage">
            <img
              src="/images/MahekLogo.webp"
              alt="Logo"
              className={styles.logoImage}
            />
          </a>

          {/* Desktop Menu */}
          <ul className={styles.desktopMenu}>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`${styles.navLink} ${
                    activeSection === link.href ? styles.activeLink : ""
                  }`}
                >
                  {link.label}
                  <span className={styles.underline} />
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button (Minimal Two-Bar / Close Icon) */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={`${styles.menuButton} ${
              menuOpen ? styles.menuButtonOpen : ""
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={styles.iconTop} />
            <span className={styles.iconBottom} />
          </button>
        </nav>
      </motion.header>

      {/* Mobile Right Sidebar Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className={styles.mobileBackdrop}
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={styles.mobileDrawer}
              aria-label="Mobile navigation"
            >
              <div className={styles.drawerHeader}>
                <span className={styles.drawerEyebrow}>Navigate</span>
                <span className={styles.drawerCount}>0{links.length}</span>
              </div>

              <ul className={styles.drawerMenu}>
                {links.map((link, i) => {
                  const isActive = activeSection === link.href;
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{
                        delay: 0.06 + i * 0.04,
                        duration: 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={styles.drawerMenuItem}
                    >
                      <a
                        href={link.href}
                        onClick={handleLinkClick}
                        className={`${styles.drawerNavLink} ${
                          isActive ? styles.drawerNavLinkActive : ""
                        }`}
                      >
                        <span className={styles.drawerLinkLeft}>
                          <span className={styles.drawerIndex}>0{i + 1}</span>
                          <span className={styles.drawerLinkText}>
                            {link.label}
                          </span>
                        </span>
                        <span className={styles.drawerArrow}>→</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className={styles.drawerFooter}>
                <span className={styles.drawerDot} />
                <span className={styles.drawerFooterText}>Tap outside to close</span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}