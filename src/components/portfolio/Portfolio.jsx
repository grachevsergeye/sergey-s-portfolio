
import { useEffect, useRef, useState } from "react";
import "./portfolio.css";

import { motion, useScroll, useTransform } from "motion/react";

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

  return (
    <div className="pItem" ref={ref}>
      <motion.div
        variants={imgVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.1 }}
        className="pImg"
      >
        <img src={item.img} alt={item.title} />
      </motion.div>

      <motion.div
        variants={textVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.1 }}
        className="pText"
      >
        <motion.h1 variants={textVariants}>{item.title}</motion.h1>
        <motion.p variants={textVariants}>{item.desc}</motion.p>

        <motion.a
          variants={textVariants}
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

  // Five cards need five viewport heights in total:
  // one sticky viewport + four viewport heights of horizontal travel.
  const portfolioHeight = isMobile ? "auto" : `${items.length * 100}vh`;

  return (
    <div
      className="portfolio"
      id="portfolio"
      ref={ref}
      style={{ height: portfolioHeight }}
    >
      <motion.div
        ref={listRef}
        className="pList"
        style={{ x: xTranslate }}
      >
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