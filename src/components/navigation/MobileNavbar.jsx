import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import { useTranslation } from "react-i18next";

import MobileLanguageSwitcher from "../lang/MobileLanguageSwitcher";

const SocialIcon = ({ type }) => {
  const common = {
    viewBox: "0 0 24 20",
    width: 22,
    height: 22,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (type) {
    case "github":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.7.08-.7 1.14.08 1.74 1.17 1.74 1.17 1.02 1.74 2.67 1.24 3.32.95.1-.73.4-1.24.73-1.52-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.17-3.03-.12-.29-.51-1.44.11-3 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.62 1.56.23 2.71.11 3 .73.8 1.17 1.8 1.17 3.03 0 4.33-2.63 5.29-5.14 5.57.4.35.76 1.03.76 2.07v3.11c0 .3.21.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
        </svg>
      );

    case "telegram":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M21.7 3.2a1.4 1.4 0 0 0-1.4-.2L3.1 9.7c-1.2.5-1.2 1.2-.2 1.5l4.4 1.4 1.7 5.3c.2.6.1.8.7.8.5 0 .7-.2 1-.5l2.1-2 4.4 3.2c.8.5 1.4.2 1.6-.7L21.8 4.5c.2-.8-.1-1.2-.1-1.3ZM9 12.3l9.2-5.8c.5-.3.9-.1.5.2l-7.6 7-.3 3.4L9 12.3Z" />
        </svg>
      );

    case "instagram":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M20.1 11.7a8.1 8.1 0 0 1-11.9 7.1L4 20l1.2-4A8.1 8.1 0 1 1 20.1 11.7Z" />
          <path d="M9 8.4c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.3 0 .6.5.9 1.2 1.6 2.1 2.1.3.2.4.2.6 0l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.3.6-.1.4-.4 1-.8 1.3-.4.4-1 .6-1.5.6-.6 0-1.5-.3-2.5-.8-1.2-.6-2.2-1.6-3-2.7-.8-1.1-1.2-2.2-1.2-3.1 0-.7.3-1.2.6-1.6Z" />
        </svg>
      );

    default:
      return null;
  }
};

const navigation = [
  { id: "home", key: "navHome", number: "01" },
  { id: "services", key: "navServices", number: "02" },
  { id: "portfolio", key: "navPortfolio", number: "03" },
  { id: "faq", key: "navFaq", number: "04" },
  { id: "contact", key: "navContact", number: "05" },
];

const socials = [
  {
    label: "GitHub",
    icon: "github",
    href: "https://github.com/grachevsergeye",
    hover:
      "hover:border-white/30 hover:bg-white/10 hover:text-white hover:shadow-[0_0_22px_rgba(255,255,255,0.12)]",
  },
  {
    label: "Telegram",
    icon: "telegram",
    href: "https://t.me/grachevsergeye",
    hover:
      "hover:border-sky-300/40 hover:bg-sky-400/10 hover:text-sky-300 hover:shadow-[0_0_22px_rgba(56,189,248,0.18)]",
  },
  {
    label: "Instagram",
    icon: "instagram",
    href: "https://www.instagram.com/grachevsergeyee",
    hover:
      "hover:border-pink-300/40 hover:bg-pink-400/10 hover:text-pink-300 hover:shadow-[0_0_22px_rgba(236,72,153,0.18)]",
  },
  {
    label: "WhatsApp",
    icon: "whatsapp",
    href: "https://wa.me/79515568959",
    hover:
      "hover:border-green-300/40 hover:bg-green-400/10 hover:text-green-300 hover:shadow-[0_0_22px_rgba(74,222,128,0.18)]",
  },
];

const MobileNavbar = () => {
  const [open, setOpen] = useState(false);
  const [menuContentVisible, setMenuContentVisible] = useState(false);

  const [activeSection, setActiveSection] = useState("home");

  const { t } = useTranslation();
  const lenis = useLenis();

  const closeMenu = () => {
    setMenuContentVisible(false);
    setOpen(false);
  };

  const toggleMenu = () => {
    if (open) {
      closeMenu();
      return;
    }

    setMenuContentVisible(false);
    setOpen(true);
  };

  // Navigation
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

  // Lock and unlock Lenis while the menu is open.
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

  // Track the currently visible section.
  useEffect(() => {
    let animationFrame = null;

    const updateActiveSection = () => {
      animationFrame = null;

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

    updateActiveSection();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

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

  // Close the menu when switching to desktop.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 769px)");

    const handleResize = () => {
      if (mediaQuery.matches) {
        setMenuContentVisible(false);
        setOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  // Menu overlay
  const menu = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-navigation"
          id="mobile-navigation-menu"
          data-lenis-prevent
          initial={{ opacity: 0, x: "-100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "-100%" }}
          onAnimationComplete={() => {
            if (open) setMenuContentVisible(true);
          }}
          transition={{
            duration: 0.35,
            ease: "easeInOut",
          }}
          role="dialog"
          aria-modal="true"
          aria-label={t("navMenu")}
          className="
    mobile-navigation-overlay
    fixed inset-0 z-[1100]

    hidden max-[768px]:block

    isolate
    w-full max-w-none
    min-h-0

    overflow-x-hidden
    overflow-y-auto
    overscroll-contain

    bg-[#08070b]

    px-6 pt-[90px] pb-[30px]
    text-white

    [-webkit-overflow-scrolling:touch]

    max-[380px]:px-[18px]
    max-[380px]:pt-[86px]
    max-[380px]:pb-6
  "
        >
          {/* Footer-style purple atmospheric glow */}
          <div
            aria-hidden="true"
            className="
    pointer-events-none absolute
    inset-x-[-10%] bottom-[-35%]
    h-[100%] z-0

    bg-[radial-gradient(ellipse_at_50%_60%,rgba(120,76,221,0.48),rgba(121,93,187,0.12)_38%,transparent_70%)]
  "
          />

          {/* Dotted texture */}
          <div
            aria-hidden="true"
            className="
    pointer-events-none absolute inset-0 z-0
    opacity-25

    bg-[radial-gradient(circle,rgba(255,255,255,0.22)_1px,transparent_1.3px)]
    bg-[length:9px_9px]
  "
          />

          {/* Bottom purple gradient */}
          <div
            aria-hidden="true"
            className="
    pointer-events-none absolute inset-0 z-0

    bg-[linear-gradient(to_top,rgba(120,76,221,0.18),transparent_65%)]
  "
          />
          <div
            className="
    relative z-10 mx-auto flex min-h-full
    w-full max-w-[560px]
    flex-col
  "
          >
            {/* Menu introduction and language */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={
                menuContentVisible
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 18 }
              }
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
    mb-9 flex items-center
    justify-between gap-4

    max-[380px]:mb-[26px]
    max-[380px]:gap-2
  "
            >
              <div>
                <span
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[2px]
                    text-[#ac94d2]
                  "
                >
                  {t("navExplore")}
                </span>

                <h2
                  className="
                    mt-[5px]
                    text-[clamp(32px,8vw,46px)]
                    font-normal leading-[1.1]
                  "
                >
                  {t("navMenu")}
                </h2>
              </div>

              <div className="relative z-[5] shrink-0">
                <MobileLanguageSwitcher />
              </div>
            </motion.div>

            {/* Navigation links */}
            <nav
              aria-label={t("navMenu")}
              className="
                flex flex-col
                border-t border-white/[0.13]
              "
            >
              {navigation.map((item, index) => {
                const isActive = activeSection === item.id;

                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -22 }}
                    animate={
                      menuContentVisible
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -22 }
                    }
                    transition={{
                      duration: 0.38,
                      delay: 0.04 + index * 0.065,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`
    group relative flex min-h-[76px]
    w-full items-center gap-5
    overflow-hidden

    border-x-0 border-t-0
    border-b border-white/[0.12]

    bg-transparent
    px-3 py-4

    text-left
    [font-family:inherit]
    cursor-pointer

    transition-all duration-300

    max-[380px]:min-h-[68px]

    ${isActive ? "text-[#c8b6ec]" : "text-white/75 hover:text-white"}
  `}
                  >
                    {/* Active indicator */}
                    <span
                      aria-hidden="true"
                      className={`
      absolute inset-y-4 left-0
      w-[2px] rounded-full
      bg-[#a17be5]

      transition-all duration-300

      ${
        isActive
          ? "scale-y-100 opacity-100"
          : "scale-y-50 opacity-0 group-hover:scale-y-100 group-hover:opacity-100"
      }
    `}
                    />

                    {/* Number */}
                    <span
                      className={`
      shrink-0 text-[11px]
      font-semibold tracking-wider
      transition-colors duration-300

      ${isActive ? "text-[#b6a1d9]" : "text-white/35"}
    `}
                    >
                      {item.number}
                    </span>

                    {/* Label */}
                    <span
                      className="
      flex-1
      text-[clamp(25px,7vw,38px)]
      font-medium leading-[1.2]
      tracking-[-0.035em]

      max-[380px]:text-[26px]
    "
                    >
                      {t(item.key)}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            {/* SOCIAL LINKS */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={
                menuContentVisible
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{
                duration: 0.38,
                delay: 0.62,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9"
            >
              <div className="flex items-center justify-between">
                <span
                  className="
        text-[11px] font-semibold
        uppercase tracking-[2px]
        text-[#ac94d2]
      "
                >
                  {t("navConnect")}
                </span>
              </div>

              <nav
                aria-label={t("footerSocialsLabel")}
                className="mt-4 flex items-center gap-3"
              >
                {socials.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    onClick={closeMenu}
                    whileHover={{ y: -4, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    initial={{ opacity: 0, y: 14, scale: 0.92 }}
                    animate={
                      menuContentVisible
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 14, scale: 0.92 }
                    }
                    transition={{
                      duration: 0.38,
                      delay: 0.68 + index * 0.065,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`
          group relative flex
          h-12 w-12 items-center justify-center
          overflow-hidden rounded-xl

          border border-white/10
          bg-gradient-to-br
          from-white/[0.09] to-white/[0.025]

          text-white/55
          backdrop-blur-md

          transition-all duration-300

          focus-visible:outline-2
          focus-visible:outline-accent-light
          focus-visible:outline-offset-4

          ${social.hover}
        `}
                  >
                    <span
                      aria-hidden="true"
                      className="
            pointer-events-none absolute inset-0
            bg-gradient-to-br
            from-white/[0.10] to-transparent
            opacity-1 transition-opacity duration-300
            group-hover:opacity-100
          "
                    />

                    <span className="relative z-10 transition-transform duration-300 group-hover:scale-110">
                      <SocialIcon type={social.icon} />
                    </span>
                  </motion.a>
                ))}
              </nav>
            </motion.div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={
                menuContentVisible
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 12 }
              }
              transition={{
                duration: 0.4,
                delay: 1.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
    mt-auto flex items-center
    justify-between gap-3

    pt-10

    text-[11px] text-white/45
  "
            >
              <span
                className="
                  text-xl font-bold
                  text-[#a995d0]
                "
              >
                © {new Date().getFullYear()} Sergey Grachev
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Fixed header
  const header = (
    <header
      className="
  fixed inset-x-0 top-0 z-[1102]

  hidden h-16
  items-center justify-between
  px-5

  border-0
  bg-transparent
  shadow-none
  backdrop-blur-none

  max-[768px]:flex
"
    >
      {/* Brand */}
      <button
        type="button"
        onClick={() => navigateTo("home")}
        className="
          flex items-center gap-[11px]

          border-0 bg-transparent p-0

          text-white
          [font-family:inherit]
          cursor-pointer
        "
      >
        <span className="flex flex-col gap-[2px]">
          <strong className="text-sm font-semibold leading-none">
            Sergey Grachev
          </strong>

          <small
            className="
              text-[9px] font-medium
              tracking-[2px] text-[#b6a1d9]
            "
          >
            PORTFOLIO
          </small>
        </span>
      </button>

      {/* Hamburger */}
      <button
        type="button"
        onClick={toggleMenu}
        aria-label={open ? t("navClose") : t("navOpen")}
        aria-expanded={open}
        aria-controls="mobile-navigation-menu"
        className="
          relative flex h-11 w-11
          flex-col items-center justify-center
          gap-[6px]

          rounded-xl
          border border-white/[0.14]
          bg-transparent

          cursor-pointer

          transition-colors duration-300

          hover:bg-[rgba(121,93,187,0.2)]
        "
      >
        <span
          className={`
            block h-[2px] w-[19px]
            rounded-full bg-white

            transition-all duration-300

            ${open ? "[transform:translateY(8px)_rotate(45deg)]" : ""}
          `}
        />

        <span
          className={`
            block h-[2px] w-[19px]
            rounded-full bg-white

            transition-all duration-200

            ${open ? "opacity-0" : "opacity-100"}
          `}
        />

        <span
          className={`
            block h-[2px] w-[19px]
            rounded-full bg-white

            transition-all duration-300

            ${open ? "[transform:translateY(-8px)_rotate(-45deg)]" : ""}
          `}
        />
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
