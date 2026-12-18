import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

const SocialIcon = ({ type }) => {
  const common = {
    viewBox: "0 0 24 20",
    width: 21,
    height: 21,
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

const Footer = ({ wordY, glowY }) => {
  const year = new Date().getFullYear();
  const { t } = useTranslation();

  const word = "SERGEY";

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

  return (
    <footer
      className="
        footer-reveal relative isolate
        h-[var(--footer-height)] w-full
        overflow-hidden bg-[#08070b]
        text-white
      "
    >
      {/* Purple background glow */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="
          pointer-events-none absolute
          inset-x-[-10%] bottom-[-45%]
          h-[120%] z-0

          bg-[radial-gradient(ellipse_at_50%_60%,rgba(120,76,221,0.55),rgba(121,93,187,0.12)_38%,transparent_70%)]
        "
      />

      {/* Dot texture */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 z-0
          opacity-30

          bg-[radial-gradient(circle,rgba(255,255,255,0.22)_1px,transparent_1.3px)]
          bg-[length:9px_9px]
        "
      />

      {/* Subtle red-purple atmospheric gradient */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 z-0

          bg-[linear-gradient(to_top,rgba(120,76,221,0.20),transparent_65%)]
        "
      />

      <div
        className="
          relative z-10 flex h-full
          flex-col justify-between

          px-[clamp(22px,4vw,75px)]
          pt-[clamp(24px,4vh,42px)]
          pb-[clamp(20px,3vh,32px)]
        "
      >
        {/* TOP BAR */}
        <div
          className="
            flex flex-wrap items-center
            justify-between gap-6

            border-b border-white/15
            pb-6
          "
        >
          {/* Copyright */}
          <div
            className="
              text-[10px] font-medium
              uppercase tracking-[0.16em]
              text-white/60
            "
          >
            © {year} · {t("footerRights")}
          </div>

          {/* Social links */}
          <nav
            aria-label={t("footerSocialsLabel")}
            className="flex items-center gap-3"
          >
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                whileHover={{ y: -4, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 22,
                }}
                className={`
        group relative flex
        h-11 w-11 items-center justify-center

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
                {/* Soft internal glow */}
                <span
                  aria-hidden="true"
                  className="
          pointer-events-none absolute inset-0
          bg-gradient-to-br
          from-white/[0.10] to-transparent
          opacity-0 transition-opacity duration-300
        "
                />

                <span className="relative z-10 transition-transform duration-300 group-hover:scale-110">
                  <SocialIcon type={social.icon} />
                </span>
              </motion.a>
            ))}
          </nav>
        </div>

        {/* GIANT PARALLAX WORDMARK */}
        <div
          className="
          relative flex min-h-0
          flex-1 items-center justify-center
          overflow-hidden
        "
        >
          <motion.div
            aria-hidden="true"
            style={{ y: wordY }}
            className="
              absolute inset-x-0
              flex items-center justify-center
              will-change-transform
            "
          >
            <span
              className="
                whitespace-nowrap
                select-none

                font-oswald font-extrabold
                uppercase leading-[0.75]

                text-[clamp(120px,27vw,520px)]
                tracking-[-0.09em]

                text-[#f4f0fa]
              "
            >
              {word.slice(0, -1)}
              <span className="text-[#a17be5]">{word.slice(-1)}</span>
            </span>
          </motion.div>
        </div>

        {/* BOTTOM BAR */}
        <div
          className="
            flex flex-wrap items-center
            justify-between gap-4

            border-t border-white/15
            pt-5
          "
        >
          <span
            className="
              text-[9px] font-medium
              uppercase tracking-[0.18em]
              text-white/45
            "
          >
            {t("footerBuiltWith")}
          </span>

          <a
            href="#home"
            className="
              group flex items-center gap-3

              text-[10px] font-semibold
              uppercase tracking-[0.17em]
              text-white/75

              transition-colors duration-200
              hover:text-accent-light

              focus-visible:outline-2
              focus-visible:outline-accent-light
              focus-visible:outline-offset-4
            "
          >
            {t("footerBackToTop")}

            <span
              aria-hidden="true"
              className="
                inline-block text-base
                transition-transform duration-300
                group-hover:-translate-y-1
              "
            >
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
