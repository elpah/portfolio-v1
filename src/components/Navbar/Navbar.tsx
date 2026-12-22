"use client";
import React, { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import localFont from "next/font/local";
import styles from "./navbar.module.scss";

const myfont = localFont({ src: "../../fonts/AnkhSanctuary-nROx4.ttf" });

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

const CV_HREF = "/documents/CV_El-Pachris_Obeng.pdf";

type SectionId = (typeof NAV_LINKS)[number]["id"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  const restoreScroll = () => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  };

  const closeMenu = () => {
    restoreScroll();
    setIsOpen(false);
  };

  const scrollToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId
  ) => {
    event.preventDefault();
    closeMenu();
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    window.history.pushState(null, "", `#${id}`);
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ratios = new Map<string, number>();
    const observedIds = ["homepage", ...NAV_LINKS.map((link) => link.id)];

    const updateActiveSection = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (atBottom) {
        setActiveSection("contact");
        return;
      }

      const homepageRatio = ratios.get("homepage") ?? 0;
      let bestId: SectionId | null = null;
      let bestRatio = 0;

      for (const { id } of NAV_LINKS) {
        const ratio = ratios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (homepageRatio > 0 && homepageRatio >= bestRatio) {
        setActiveSection(null);
        return;
      }

      setActiveSection(bestRatio > 0 ? bestId : null);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }
        updateActiveSection();
      },
      {
        threshold: [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
        rootMargin: "-64px 0px -35% 0px",
      }
    );

    for (const id of observedIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    if (isOpen) {
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
    } else {
      html.style.overflow = "";
      body.style.overflow = "";
    }
    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`${styles.nav_cover} ${isScrolled ? styles.scrolled : ""}`}
    >
      <nav className={styles.container} aria-label="Primary">
        <a
          href="#homepage"
          onClick={scrollToTop}
          className={styles.logo_container}
        >
          <img
            className={styles.logo_container_img}
            src="/images/logo_icon.png"
            alt=""
          />
          <span style={myfont.style} className={styles.logo_container_name}>
            EL-PACHRIS
          </span>
        </a>

        <div className={styles.desktop_actions}>
          <ul className={styles.container_list}>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`${styles.container_list_items} ${
                    activeSection === link.id ? styles.active : ""
                  }`}
                  onClick={(event) => scrollToSection(event, link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a className={styles.cv_button} href={CV_HREF} download>
            Download CV
          </a>
        </div>

        <button
          type="button"
          className={styles.container_hamburger}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </nav>

      <div
        className={`${styles.mobile_menu} ${isOpen ? styles.mobile_menu_open : ""}`}
        hidden={!isOpen}
      >
        <ul className={styles.mobile_list}>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`${styles.mobile_link} ${
                  activeSection === link.id ? styles.active : ""
                }`}
                onClick={(event) => scrollToSection(event, link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          className={styles.cv_button}
          href={CV_HREF}
          download
          onClick={closeMenu}
        >
          Download CV
        </a>
      </div>
    </header>
  );
}
