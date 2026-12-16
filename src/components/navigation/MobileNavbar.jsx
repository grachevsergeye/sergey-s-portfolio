import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import { useTranslation } from "react-i18next";

import MobileLanguageSwitcher from "../lang/MobileLanguageSwitcher";
import "./MobileNavbar.css";

const navigation = [
  { id: "home", key: "navHome", number: "01" },
  { id: "services", key: "navServices", number: "02" },
  { id: "portfolio", key: "navPortfolio", number: "03" },
  { id: "contact", key: "navContact", number: "04" },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/grachevsergeye",
  },
  {
    label: "Telegram",
    href: "https://t.me/grachevsergeye",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/grachevsergeyee",
  },
  {
    label: "Whatsapp",
    href: "https://wa.me/79515568959",
  },
];

const MobileNavbar = () => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();
  const lenis = useLenis();
  const [activeSection, setActiveSection] = useState("home");

  const closeMenu = () => setOpen(false);

  const navigateTo = (id) => {
    closeMenu();

    if (lenis) {
      lenis.start();

      lenis.scrollTo(`#${id}`, {
        offset: -64,
        duration: 1.1,
      });
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  useEffect(() => {
    if (!lenis) return;

    if (open) {
      lenis.stop();
    } else {
      lenis.start();
    }

    return () => {
      lenis.start();
    };
  }, [open, lenis]);

  useEffect(() => {
    let animationFrame = null;

    const updateActiveSection = () => {
      animationFrame = null;

      // The section crossing this line is considered active.
      const marker = window.innerHeight * 0.35 + 64;

      let currentSection = "home";

      navigation.forEach((item) => {
        const section = document.getElementById(item.id);

        if (!section) return;

        const top = section.getBoundingClientRect().top;

        if (top <= marker) {
          currentSection = item.id;
        }
      });

      setActiveSection((previous) =>
        previous === currentSection ? previous : currentSection,
      );
    };

    const scheduleUpdate = () => {
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(updateActiveSection);
    };

    // Initial position
    updateActiveSection();

    // Native scrolling
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    // Lenis scrolling
    if (lenis) {
      lenis.on("scroll", scheduleUpdate);
    }

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      if (lenis) {
        lenis.off("scroll", scheduleUpdate);
      }

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [lenis]);

  // Close the menu when switching to desktop resolution.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 769px)");

    const handleResize = () => {
      if (mediaQuery.matches) {
        setOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  const menu = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-navigation"
          id="mobile-navigation-menu"
          className="mobile-menu-overlay"
          data-lenis-prevent
          initial={{ opacity: 0, x: "-100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "-100%" }}
          transition={{
            duration: 0.35,
            ease: "easeInOut",
          }}
          role="dialog"
          aria-modal="true"
          aria-label={t("navMenu")}
        >
          <div className="mobile-menu-inner">
            {/* Menu introduction and language */}
            <div className="mobile-menu-top">
              <div>
                <span className="mobile-menu-caption">{t("navExplore")}</span>
                <h2>{t("navMenu")}</h2>
              </div>

              <div className="mobile-menu-language">
                <MobileLanguageSwitcher />
              </div>
            </div>

            {/* Main navigation */}
            <nav className="mobile-menu-links" aria-label={t("navMenu")}>
              {navigation.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`mobile-menu-link ${
                    activeSection === item.id ? "active" : ""
                  }`}
                  aria-current={
                    activeSection === item.id ? "location" : undefined
                  }
                >
                  <span className="mobile-menu-number">{item.number}</span>

                  <span className="mobile-menu-link-text">{t(item.key)}</span>

                  <span className="mobile-menu-arrow" aria-hidden="true">
                  </span>
                </button>
              ))}
            </nav>

            {/* Social links */}
            <div className="mobile-menu-social">
              <span className="mobile-menu-caption">{t("navConnect")}</span>

              <div className="mobile-social-links">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                  >
                    {social.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom decoration */}
            <div className="mobile-menu-footer">
              <span>© {new Date().getFullYear()} Sergey Grachev</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const header = (
    <header className={`mobile-nav-header ${open ? "is-open" : ""}`}>
      <button
        type="button"
        onClick={() => navigateTo("home")}
        className="mobile-nav-brand"
      >
        <span className="mobile-brand-copy">
          <strong>Sergey Grachev</strong>
          <small>PORTFOLIO</small>
        </span>
      </button>

      <button
        type="button"
        className={`mobile-nav-toggle ${open ? "active" : ""}`}
        onClick={() => setOpen((previous) => !previous)}
        aria-label={open ? t("navClose") : t("navOpen")}
        aria-expanded={open}
        aria-controls="mobile-navigation-menu"
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );

  return (
    <>
      {createPortal(header, document.body)}
      {createPortal(menu, document.body)}
    </>
  );
};

export default MobileNavbar;
