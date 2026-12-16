
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";

import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";

const LanguageTransitionContext = createContext(null);

const supportedLanguages = ["en", "ru", "es"];

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const waitForRender = () =>
  new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(resolve);
    });
  });

export const useLanguageTransition = () => {
  const context = useContext(LanguageTransitionContext);

  if (!context) {
    throw new Error(
      "useLanguageTransition must be used inside LanguageTransition"
    );
  }

  return context;
};

const LanguageTransition = ({ children }) => {
  const { i18n } = useTranslation();

  const [covered, setCovered] = useState(false);
  const changing = useRef(false);

  const changeLanguage = useCallback(
    async (code) => {
      const target = code.split("-")[0];

      const current = (
        i18n.resolvedLanguage || i18n.language || "en"
      ).split("-")[0];

      if (
        !supportedLanguages.includes(target) ||
        target === current ||
        changing.current
      ) {
        return;
      }

      changing.current = true;

      try {
        // 1. Cover the page BEFORE changing the language.
        setCovered(true);

        // Allow the overlay to finish fading in.
        await delay(120);

        // 2. Change the translations underneath the overlay.
        await i18n.changeLanguage(target);

        // Persist the selected language.
        localStorage.setItem("portfolio-language", target);

        // Allow React to render the translated content.
        await waitForRender();
      } catch (error) {
        console.error("Language switching failed:", error);
      } finally {
        // 3. Reveal the translated page.
        setCovered(false);

        await delay(180);

        changing.current = false;
      }
    },
    [i18n]
  );

  return (
    <LanguageTransitionContext.Provider value={changeLanguage}>
      {children}

      {createPortal(
        <AnimatePresence>
          {covered && (
            <motion.div
              key="language-overlay"
              className="language-transition-mask"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.12,
                ease: "easeOut",
              }}
              aria-hidden="true"
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </LanguageTransitionContext.Provider>
  );
};

export default LanguageTransition;