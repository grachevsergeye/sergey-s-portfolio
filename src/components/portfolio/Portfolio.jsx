
import { useEffect, useRef, useState } from "react";
import "./portfolio.css";

import {
  motion,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";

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

const ListItem = ({ item }) => {
  const { t } = useTranslation();

  const ref = useRef(null);

  const isInView = useInView(ref, {
    margin: "-100px",
    once: true,
  });

  return (
    <div className="pItem" ref={ref}>
      <motion.div
        variants={imgVariants}
        animate={isInView ? "animate" : "initial"}
        className="pImg"
      >
        <img src={item.img} alt={item.title} />
      </motion.div>

      <motion.div
        variants={textVariants}
        animate={isInView ? "animate" : "initial"}
        className="pText"
      >
        <motion.h1 variants={textVariants}>
          {item.title}
        </motion.h1>

        <motion.p variants={textVariants}>
          {item.desc}
        </motion.p>

        <motion.a
          variants={textVariants}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button type="button">
            {t("view")}
          </button>
        </motion.a>
      </motion.div>
    </div>
  );
};

const Portfolio = () => {
  const ref = useRef(null);

  const { t } = useTranslation();

  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 768px)").matches
  );

  const [viewportWidth, setViewportWidth] = useState(
    () => window.innerWidth
  );

  useEffect(() => {
    const updateLayout = () => {
      setIsMobile(
        window.matchMedia("(max-width: 768px)").matches
      );

      setViewportWidth(window.innerWidth);
    };

    window.addEventListener("resize", updateLayout);

    return () => {
      window.removeEventListener("resize", updateLayout);
    };
  }, []);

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

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Five cards require four viewport widths of horizontal travel.
  const xTranslate = useTransform(
    scrollYProgress,
    [0, 1],
    isMobile
      ? [0, 0]
      : [0, -viewportWidth * (items.length - 1)]
  );

  const isPortfolioInView = useInView(ref, {
    margin: "-50% 0px -50% 0px",
  });

  return (
    <div className="portfolio" id="portfolio" ref={ref}>
      <motion.div
        className="pList"
        style={{ x: xTranslate }}
      >
        {items.map((item) => (
          <ListItem item={item} key={item.id} />
        ))}
      </motion.div>

      {/* Desktop scroll spacers */}
      <section />
      <section />
      <section />
      <section />
      <section />

      {/* Progress indicator */}
      <div
        className="pProgress"
        style={{
          opacity: isPortfolioInView ? 1 : 0,
          pointerEvents: isPortfolioInView ? "auto" : "none",
          transition: "opacity 0.5s ease",
        }}
      >
        <svg width="80%" height="80%" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#ddd"
            strokeWidth={20}
          />

          <motion.circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#795dbb"
            strokeWidth={20}
            style={{ pathLength: scrollYProgress }}
            transform="rotate(-90 80 80)"
          />
        </svg>
      </div>
    </div>
  );
};

export default Portfolio;