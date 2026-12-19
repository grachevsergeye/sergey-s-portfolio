import { useLanguageTransition } from "../../layout/LanguageTransition";
import { motion, useAnimationControls } from "motion/react";
import { useTranslation } from "react-i18next";

const languages = [
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
  { code: "es", label: "Español" },
];

const MobileLanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = useLanguageTransition();

  const controls = useAnimationControls();

  const currentCode = (i18n.resolvedLanguage || i18n.language || "en").split(
    "-",
  )[0];

  const currentIndex = languages.findIndex(
    (language) => language.code === currentCode,
  );

  const currentLanguage = languages[currentIndex] || languages[0];

  const nextLanguage =
    languages[(Math.max(currentIndex, 0) + 1) % languages.length];

  const toggleLanguage = async () => {
    await controls.start({
      rotate: [0, -2.5, 2.5, -1.5, 0],
      scale: [1, 0.97, 1.015, 1],
      y: [0, -1, 0],

      transition: {
        duration: 0.42,
        ease: "easeInOut",
      },
    });

    await changeLanguage(nextLanguage.code);
  };

  return (
    <motion.button
      type="button"
      animate={controls}
      onClick={toggleLanguage}
      aria-label={`Switch language to ${nextLanguage.label}`}
      style={{
        WebkitTapHighlightColor: "transparent",
        touchAction: "manipulation",
        backdropFilter: "blur(20px) saturate(160%)",
        WebkitBackdropFilter: "blur(20px) saturate(160%)",
        background:
          "linear-gradient(135deg, rgba(55,35,91,0.76), rgba(42,27,75,0.62) 52%, rgba(27,19,51,0.76))",
      }}
      className="
    mobile-language-switcher
    relative isolate overflow-hidden

    inline-flex items-center justify-center
    gap-[9px]

    rounded-full
    border border-[#c8afff]/25

    px-[15px] py-[10px]

    font-[inherit] text-[13px]
    font-medium text-white

    shadow-[inset_0_1px_1px_rgba(255,255,255,0.20),inset_0_-1px_2px_rgba(20,10,40,0.45),0_8px_24px_rgba(20,10,40,0.30)]

    cursor-pointer
    select-none

    transition-all duration-300

    hover:border-[#c8afff]/40
    hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.24),0_8px_30px_rgba(121,93,187,0.24)]

    focus-visible:outline-2
    focus-visible:outline-[#d2baff]
    focus-visible:outline-offset-3
  "
    >
      {/* Subtle violet liquid reflection */}
      <span
        aria-hidden="true"
        className="
    pointer-events-none absolute inset-0 z-0

    bg-[radial-gradient(ellipse_at_15%_0%,rgba(198,174,255,0.20),transparent_60%),radial-gradient(ellipse_at_90%_100%,rgba(121,93,187,0.25),transparent_65%)]
  "
      />

      {/* Fine glass reflection */}
      <span
        aria-hidden="true"
        className="
    pointer-events-none absolute
    inset-x-4 top-px z-0 h-px

    bg-gradient-to-r
    from-transparent via-white/35 to-transparent
  "
      />

      <svg
        viewBox="0 0 512 512"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        height="20"
        width="20"
        aria-hidden="true"
        className="
          relative z-10
          h-5 w-5 shrink-0
          text-[#e0d0ff]

          drop-shadow-[0_0_8px_rgba(203,180,255,0.5)]
        "
      >
        <path d="M 256 496 Q 297 496 332 430 Q 349 397 358 352 L 154 352 L 154 352 Q 163 397 180 430 Q 215 496 256 496 L 256 496 Z M 151 336 L 361 336 L 151 336 L 361 336 Q 368 298 368 256 Q 368 214 361 176 L 151 176 L 151 176 Q 144 214 144 256 Q 144 298 151 336 L 151 336 Z M 154 160 L 358 160 L 154 160 L 358 160 Q 349 115 332 82 Q 297 16 256 16 Q 215 16 180 82 Q 163 115 154 160 L 154 160 Z M 378 176 Q 384 214 384 256 Q 384 298 378 336 L 482 336 L 482 336 Q 496 298 496 256 Q 496 214 482 176 L 378 176 L 378 176 Z M 476 160 Q 453 107 409 71 L 409 71 L 409 71 L 409 71 Q 365 35 308 22 Q 355 64 375 160 L 476 160 L 476 160 Z M 137 160 Q 157 65 204 22 Q 147 35 103 71 Q 59 107 36 160 L 137 160 L 137 160 Z M 30 176 Q 16 214 30 256 Q 16 298 30 336 L 134 336 L 134 336 Q 128 298 128 256 Q 128 214 134 176 L 30 176 L 30 176 Z M 308 491 Q 365 477 409 441 L 409 441 L 409 441 Q 453 405 476 352 L 375 352 L 375 352 Q 355 448 308 491 L 308 491 Z M 205 491 Q 158 448 137 352 L 36 352 L 36 352 Q 59 405 103 441 Q 147 477 205 491 L 205 491 Z M 256 512 Q 186 511 128 478 L 128 478 L 128 478 Q 70 444 34 384 Q 0 323 0 256 Q 0 189 34 128 Q 70 68 128 34 Q 186 1 256 0 Q 326 1 384 34 Q 442 68 478 128 Q 512 189 512 256 Q 512 323 478 384 Q 442 444 384 478 Q 326 511 256 512 L 256 512 Z" />
      </svg>

      <span className="relative z-10 drop-shadow-sm">
        {currentLanguage.label}
      </span>
    </motion.button>
  );
};

export default MobileLanguageSwitcher;
