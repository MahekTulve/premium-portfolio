"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
// Assuming this is where your logo is located
import styles from "./Navigation.module.css";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  // 'visible' controls sliding in/out from top
  const [visible, setVisible] = useState(false);
  // 'scrolled' controls the background blur (added after passing hero)
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  
  // Ref for the header to detect height if needed
  const headerRef = useRef<HTMLDivElement>(null);

  // 1. Handle Scroll Logic (Visibility & Blur)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Change this value (500) to match the height of your first section (Hero)
      const heroHeight = 500; 

      // Show navbar after scrolling down 500px
      if (currentScrollY > heroHeight) {
        setVisible(true);
        setScrolled(true);
      } else {
        setVisible(false);
        setScrolled(false);
      }
    };

    // Run once on mount in case of refresh midway down the page
    handleScroll();
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Handle Active Section Highlight (Intersection Observer)
  useEffect(() => {
    const observerOptions = {
      root: null,
      // Trigger when section is 30% visible in viewport
      rootMargin: '0px',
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

    // Observe all sections defined in links
    links.forEach((link) => {
      const element = document.querySelector(link.href);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // 3. Prevent scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close mobile menu on click (for hash links)
  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    // Optional: smooth scroll polyfill if needed, default html behavior is usually fine
  };

  return (
    <>
      <motion.header
        ref={headerRef}
        // Framer motion handles the initial mount animation, CSS handles scroll toggling
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: visible ? 0 : -100, 
          opacity: visible ? 1 : 0 
        }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${visible ? styles.visible : ""}`}
      >
        <nav className={styles.navContainer}>
          <a href="#" className={styles.logo} aria-label="Homepage">
            <img src="/images/MahekLogo.webp" alt="Logo" className={styles.logoImage} />
          </a>

          {/* Desktop Menu */}
          <ul className={styles.desktopMenu}>
            {links.map((link) => (
              <li key={link.href}>
                <a 
                  href={link.href} 
                  className={`${styles.navLink} ${activeSection === link.href ? styles.activeLink : ""}`}
                >
                  {link.label}
                  <span className={styles.underline} />
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className={styles.menuButton}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className={`${styles.burgerLine} ${
                menuOpen ? styles.burgerLineOpen1 : ""
              }`}
            />
            <span
              className={`${styles.burgerLine} ${
                menuOpen ? styles.burgerLineOpen2 : ""
              }`}
            />
            <span
              className={`${styles.burgerLine} ${
                menuOpen ? styles.burgerLineOpen3 : ""
              }`}
            />
          </button>
        </nav>
      </motion.header>

      {/* Mobile Overlay AnimatePresence */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={styles.mobileOverlay}
          >
            <ul className={styles.mobileMenu}>
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={styles.mobileNavLink}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}