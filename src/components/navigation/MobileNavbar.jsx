
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import { useTranslation } from "react-i18next";

import MobileLanguageSwitcher from "../lang/MobileLanguageSwitcher";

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
  const [activeSection, setActiveSection] = useState("home");

  const { t } = useTranslation();
  const lenis = useLenis();

  const closeMenu = () => setOpen(false);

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
        previous === currentSection ? previous : currentSection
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
          transition={{
            duration: 0.35,
            ease: "easeInOut",
          }}
          role="dialog"
          aria-modal="true"
          aria-label={t("navMenu")}
          className="
            fixed inset-0 z-[1100]

            hidden max-[768px]:block

            h-[100vh] h-[100dvh]
            w-auto max-w-full
            box-border overflow-y-auto overscroll-contain

            bg-[radial-gradient(circle_at_90%_15%,rgba(121,93,187,0.28),transparent_35%),linear-gradient(145deg,#292232,#45364f)]

            px-6 pt-[90px] pb-[30px]

            text-white

            [-webkit-overflow-scrolling:touch]

            max-[380px]:px-[18px]
            max-[380px]:pt-[86px]
            max-[380px]:pb-6
          "
        >
          <div
            className="
              mx-auto flex min-h-full
              w-full max-w-[560px]
              flex-col
            "
          >
            {/* Menu introduction and language */}
            <div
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
            </div>

            {/* Navigation links */}
            <nav
              aria-label={t("navMenu")}
              className="
                flex flex-col
                border-t border-white/[0.13]
              "
            >
              {navigation.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`
                      group flex min-h-[77px]
                      w-full items-center gap-[15px]

                      border-x-0 border-t-0
                      border-b border-white/[0.13]

                      bg-transparent
                      py-[14px] px-1

                      text-left
                      [font-family:inherit]
                      cursor-pointer

                      transition-all duration-300

                      max-[380px]:min-h-[68px]

                      ${
                        isActive
                          ? "pl-3 text-[#c8b6ec]"
                          : "text-white hover:pl-3 hover:text-[#c8b6ec]"
                      }
                    `}
                  >
                    <span
                      className="
                        shrink-0 text-[11px]
                        font-semibold text-[#a995d0]
                      "
                    >
                      {item.number}
                    </span>

                    <span
                      className="
                        flex-1
                        text-[clamp(25px,7vw,38px)]
                        font-medium leading-[1.2]

                        max-[380px]:text-[26px]
                      "
                    >
                      {t(item.key)}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`
                        text-[23px] text-[#a995d0]

                        transition-all duration-300

                        ${
                          isActive
                            ? "translate-x-0 translate-y-0 opacity-100"
                            : "-translate-x-2 translate-y-2 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                        }
                      `}
                    >
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Social links */}
            <div className="mt-9">
              <span
                className="
                  text-[11px] font-semibold
                  uppercase tracking-[2px]
                  text-[#ac94d2]
                "
              >
                {t("navConnect")}
              </span>

              <div
                className="
                  mt-4 grid
                  grid-cols-2 gap-[10px]
                "
              >
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="
                      flex min-h-[46px]
                      items-center justify-between
                      rounded-xl

                      border border-white/[0.1]
                      bg-white/[0.07]

                      px-[14px]

                      text-[13px] text-white

                      transition-all duration-300

                      hover:border-[rgba(169,149,208,0.5)]
                      hover:bg-[rgba(121,93,187,0.25)]
                    "
                  >
                    {social.label}

                    <span
                      aria-hidden="true"
                      className="text-[17px] text-[#a995d0]"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div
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
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Fixed header
  const header = (
    <header
      className={`
        fixed inset-x-0 top-0 z-[1102]

        hidden h-16
        items-center justify-between
        px-5

        border-b

        transition-[background-color,border-color]
        duration-300 ease-in-out

        max-[768px]:flex

        ${
          open
            ? "border-transparent bg-transparent backdrop-blur-none"
            : "border-white/[0.08] bg-[rgba(55,45,66,0.48)] backdrop-blur-[12px]"
        }
      `}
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
        onClick={() => setOpen((previous) => !previous)}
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

            ${
              open
                ? "[transform:translateY(8px)_rotate(45deg)]"
                : ""
            }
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

            ${
              open
                ? "[transform:translateY(-8px)_rotate(-45deg)]"
                : ""
            }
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