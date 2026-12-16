
import { TypeAnimation } from "react-type-animation";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

const Speech = () => {
  const { t, i18n } = useTranslation();

  // TypeAnimation is memoized, so remount it when the language changes.
  const language = (
    i18n.resolvedLanguage || i18n.language || "en"
  ).split("-")[0];

  return (
    <motion.div
      className="bubbleContainer"
      animate={{ opacity: [0, 1] }}
      transition={{ duration: 1 }}
    >
      <div className="bubble">
        <TypeAnimation
          key={language}
          sequence={[
            1500,
            t("w"),
            1500,
            t("g"),
            1500,
          ]}
          wrapper="span"
          speed={40}
          deletionSpeed={60}
          repeat={Infinity}
        />
      </div>

      <img src="/man.png" alt="" />
    </motion.div>
  );
};

export default Speech;