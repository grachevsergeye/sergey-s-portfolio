
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLanguageTransition } from "../../layout/LanguageTransition";

const languages = [
  { code: "en", short: "ENG", name: "English" },
  { code: "ru", short: "RUS", name: "Русский" },
  { code: "es", short: "ESP", name: "Español" },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);

  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);

  const changeLanguage = useLanguageTransition();

  const currentCode = (
    i18n.resolvedLanguage || i18n.language || "en"
  ).split("-")[0];

  const currentLanguage =
    languages.find((language) => language.code === currentCode) ||
    languages[0];

  // Restore the visitor's previously selected language.
  useEffect(() => {
    const savedLanguage = localStorage.getItem("portfolio-language");

    if (languages.some((language) => language.code === savedLanguage)) {
      void i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  // Close when clicking outside or pressing Escape.
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectLanguage = (code) => {
    void changeLanguage(code);

    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={wrapperRef}
      className="relative z-50 inline-flex"
    >
      {/* Trigger */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={`Current language: ${currentLanguage.name}`}
        aria-expanded={isOpen}
        aria-controls="language-menu"
        className="
          inline-flex h-[35px] min-w-[55px]
          items-center justify-center gap-3
          rounded-full border border-white/[0.16]
          bg-[rgba(25,22,35,0.75)]
          px-[15px]

          text-xs font-bold tracking-[1px] text-white

          cursor-pointer
          backdrop-blur-[12px]
          transition-all duration-[250ms] ease-in-out

          hover:border-accent
          hover:bg-[rgba(121,93,187,0.2)]
          hover:shadow-[0_0_18px_rgba(121,93,187,0.2)]

          aria-expanded:border-accent
          aria-expanded:bg-[rgba(121,93,187,0.2)]
          aria-expanded:shadow-[0_0_18px_rgba(121,93,187,0.2)]

          focus-visible:outline-2
          focus-visible:outline-[#a995d6]
          focus-visible:outline-offset-[3px]

          max-[600px]:h-10
          max-[600px]:min-w-[75px]
          max-[600px]:px-3
        "
      >
        <span>{currentLanguage.short}</span>

        <span
          className={`
            h-[7px] w-[7px]
            translate-y-[-2px]
            rotate-45
            border-r-[1.5px]
            border-b-[1.5px]
            border-white

            transition-transform duration-[250ms]

            ${isOpen ? "rotate-[225deg]" : ""}
          `}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          id="language-menu"
          className="
            absolute left-0 top-[calc(100%+3px)]
            z-[60]

            flex min-w-[105px]
            flex-col gap-[2px]

            rounded-[14px]
            border border-white/[0.12]
            bg-[rgba(25,22,35,0.96)]
            p-[2px]

            shadow-[0_12px_35px_rgba(0,0,0,0.3)]
            backdrop-blur-[16px]

            animate-[langMenuIn_0.2s_ease]
          "
        >
          {languages.map((language) => {
            const isActive = language.code === currentCode;

            return (
              <button
                key={language.code}
                type="button"
                onClick={() => selectLanguage(language.code)}
                aria-pressed={isActive}
                className={`
                  flex items-center justify-between
                  gap-[14px]

                  rounded-[9px]
                  border-none
                  px-[10px] py-2

                  text-left text-[13px]
                  cursor-pointer

                  transition-all duration-200

                  focus-visible:outline-2
                  focus-visible:outline-[#a995d6]
                  focus-visible:outline-offset-[3px]

                  ${
                    isActive
                      ? "bg-[rgba(121,93,187,0.25)] text-white"
                      : "bg-transparent text-white/75 hover:bg-[rgba(121,93,187,0.25)] hover:text-white"
                  }
                `}
              >
                <span>{language.name}</span>

                <span
                  className="
                    text-[10px] font-bold
                    tracking-[1px] text-[#a995d6]
                  "
                >
                  {language.short}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;