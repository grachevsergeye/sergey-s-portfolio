import { useEffect, useRef, useState } from "react";
import "./portfolio.css";

import { motion, useInView, useScroll, useTransform } from "motion/react";

import "../lang/i18n";
import { useTranslation } from "react-i18next";

const imgVariants = {
  initial: {
    x: -500,
    y: 500,
    opacity: 0,
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const textVariants = {
  initial: {
    x: 500,
    y: 500,
    opacity: 0,
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
      staggerChildren: 0.05,
    },
  },
};

const mobileImgVariants = {
  initial: {
    x: 0,
    y: 20,
    opacity: 0,
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

const mobileTextVariants = {
  initial: {
    x: 0,
    y: 20,
    opacity: 0,
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.45,
      ease: "easeOut",
      staggerChildren: 0.07,
    },
  },
};

const PortfolioIntro = ({ projectCount }) => {
  const { t } = useTranslation();
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.3,
  });

  const titleWords = t("portfolioIntroTitle").split(/\s+/);
  const subtitleWords = t("portfolioIntroSubtitle").split(/\s+/);

  const renderWords = (words, initialDelay, stagger) =>
    words.map((word, index) => (
      <span className="portfolio-intro-word-mask" key={`${word}-${index}`}>
        <motion.span
          className="portfolio-intro-word"
          initial={{
            y: "115%",
            opacity: 0,
          }}
          animate={
            isInView
              ? {
                  y: "0%",
                  opacity: 1,
                }
              : {
                  y: "115%",
                  opacity: 0,
                }
          }
          transition={{
            duration: 0.7,
            delay: initialDelay + index * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      </span>
    ));

  return (
    <section className="pItem pIntro" ref={ref}>
      <div className="portfolio-intro-content">
        <motion.span
          className="portfolio-intro-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={
            isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 15 }
          }
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {t("portfolioIntroEyebrow")}
        </motion.span>

        <h1
          className="portfolio-intro-title"
          aria-label={t("portfolioIntroTitle")}
        >
          {renderWords(titleWords, 0.25, 0.16)}
        </h1>

        <p
          className="portfolio-intro-subtitle"
          aria-label={t("portfolioIntroSubtitle")}
        >
          {renderWords(subtitleWords, 0.85, 0.075)}
        </p>

        <motion.div
          className="portfolio-intro-hint"
          initial={{ opacity: 0, y: 15 }}
          animate={
            isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 15 }
          }
          transition={{ duration: 0.5, delay: 1.65 }}
        >
          <span className="portfolio-intro-dot" />
          {t("portfolioIntroHint")}
          <span className="portfolio-intro-down">↓</span>
        </motion.div>
      </div>

      <div className="portfolio-intro-index" aria-hidden="true">
        01 <span>/</span> {String(projectCount).padStart(2, "0")}
      </div>
    </section>
  );
};

const ListItem = ({ item }) => {
  const { t } = useTranslation();
  const ref = useRef(null);

  const isInView = useInView(ref, {
    margin: "-60px",
    once: true,
  });

  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 768px)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(media.matches);

    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const imageAnimation = isMobile ? mobileImgVariants : imgVariants;
  const textAnimation = isMobile ? mobileTextVariants : textVariants;

  return (
    <div
  className="pItem project-item"
  data-project={item.id}
  ref={ref}
>
      <motion.div
        variants={imageAnimation}
        initial="initial"
        animate={isInView ? "animate" : "initial"}
        className="pImg"
      >
        <img src={item.img} alt={item.title} />
      </motion.div>

      <motion.div
        variants={textAnimation}
        initial="initial"
        animate={isInView ? "animate" : "initial"}
        className="pText"
      >
        <motion.h1 variants={textAnimation}>{item.title}</motion.h1>

        <motion.p variants={textAnimation}>{item.desc}</motion.p>

        <motion.a
          variants={textAnimation}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button type="button">{t("view")}</button>
        </motion.a>
      </motion.div>
    </div>
  );
};

const Portfolio = () => {
  const ref = useRef(null);
  const listRef = useRef(null);

  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 768px)").matches,
  );

  const [travelDistance, setTravelDistance] = useState(0);
  const { t } = useTranslation();

  const items = [
    {
      id: 1,
      img: "/p1.png",
      title: "GeePrice scraping App",
      desc: t("first"),
      link: "https://github.com/grachevsergeye/GeePriceApp",
    },
    {
      id: 2,
      img: "/p2.png",
      title: "Url Shortener System",
      desc: t("sec"),
      link: "https://github.com/grachevsergeye/ShortnrApp",
    },
    {
      id: 3,
      img: "/p3.png",
      title: "GET Recipe App",
      desc: t("third"),
      link: "https://github.com/grachevsergeye/GET-Recipe-App",
    },
    {
      id: 4,
      img: "/p4.png",
      title: "Twyford Rockets Project",
      desc: t("fourth"),
      link: "https://github.com/grachevsergeye/twyford-rockets-landing",
    },
    {
      id: 5,
      img: "/p5.png",
      title: "Real-time Chat Application",
      desc: t("fifth"),
      link: "https://github.com/grachevsergeye/SergoChatApp",
    },
  ];

  const panelCount = items.length + 1;

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");

    const measureLayout = () => {
      setIsMobile(media.matches);

      const list = listRef.current;
      if (!list) return;

      const panels = Array.from(list.querySelectorAll(".pItem"));

      const totalTrackWidth = panels.reduce(
        (total, panel) => total + panel.getBoundingClientRect().width,
        0,
      );

      // Use the visible layout viewport, not window.innerWidth.
      const viewportWidth = document.documentElement.clientWidth;

      setTravelDistance(Math.max(0, totalTrackWidth - viewportWidth));
    };

    measureLayout();

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measureLayout)
        : null;

    const list = listRef.current;
    const panels = list?.querySelectorAll(".pItem") ?? [];

    panels.forEach((panel) => observer?.observe(panel));

    window.addEventListener("resize", measureLayout);
    media.addEventListener("change", measureLayout);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measureLayout);
      media.removeEventListener("change", measureLayout);
    };
  }, [items.length]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const xTranslate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isMobile ? 0 : -travelDistance],
  );

  // Show the progress circle while the horizontal section is active.
  const progressOpacity = useTransform(
    scrollYProgress,
    [0, 0.01, 0.99, 1],
    [0, 1, 1, 0],
  );

const portfolioHeight = isMobile ? "auto" : `${panelCount * 100}vh`;

  return (
    <div
      className="portfolio"
      id="portfolio"
      ref={ref}
      style={{ height: portfolioHeight }}
    >
<motion.div ref={listRef} className="pList" style={{ x: xTranslate }}>
  <PortfolioIntro projectCount={items.length} />

  {items.map((item) => (
    <ListItem item={item} key={item.id} />
  ))}
</motion.div>

      <motion.div className="pProgress" style={{ opacity: progressOpacity }}>
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#ddd"
            strokeWidth="12"
          />

          <motion.circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#795dbb"
            strokeWidth="12"
            strokeLinecap="round"
            style={{ pathLength: scrollYProgress }}
            transform="rotate(-90 80 80)"
          />
        </svg>
      </motion.div>
    </div>
  );
};

export default Portfolio;
