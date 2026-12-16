import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./LanguageSwitcher.css";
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

  const currentCode = (i18n.resolvedLanguage || i18n.language || "en").split(
    "-",
  )[0];

  const currentLanguage =
    languages.find((language) => language.code === currentCode) || languages[0];

  // Restore the visitor's previously selected language.
  useEffect(() => {
    const savedLanguage = localStorage.getItem("portfolio-language");

    if (languages.some((language) => language.code === savedLanguage)) {
      void i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  // Close the dropdown when clicking outside or pressing Escape.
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
    <div className="language-picker" ref={wrapperRef}>
      <button
        ref={triggerRef}
        type="button"
        className="lang-trigger"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={`Current language: ${currentLanguage.name}`}
        aria-expanded={isOpen}
        aria-controls="language-menu"
      >
        <span>{currentLanguage.short}</span>
        <span className={`lang-chevron ${isOpen ? "active" : ""}`} />
      </button>

      {isOpen && (
        <div className="lang-menu" id="language-menu">
          {languages.map((language) => {
            const isActive = language.code === currentCode;

            return (
              <button
                key={language.code}
                type="button"
                className={`lang-option ${isActive ? "selected" : ""}`}
                onClick={() => selectLanguage(language.code)}
                aria-pressed={isActive}
              >
                <span>{language.name}</span>
                <span className="lang-short">{language.short}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
