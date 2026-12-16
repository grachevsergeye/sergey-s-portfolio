import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import MobileNavbar from "../components/navigation/MobileNavbar";
import SmoothScroll from "./SmoothScroll";
import LanguageTransition from "./LanguageTransition";

const MainLayout = ({ children }) => {
  const { i18n } = useTranslation();

  const language = (
    i18n.resolvedLanguage || i18n.language || "en"
  ).split("-")[0];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <SmoothScroll>
      <LanguageTransition>
        <div className={`app-layout lang-${language}`}>
          <MobileNavbar />

          <main className="app-main">
            {children}
          </main>
        </div>
      </LanguageTransition>
    </SmoothScroll>
  );
};

export default MainLayout;