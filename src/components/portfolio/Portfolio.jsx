import { useEffect, useRef, useState } from "react";

import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useVelocity,
} from "motion/react";

import "../lang/i18n";
import { useTranslation } from "react-i18next";
import { useLenis } from "lenis/react";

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

/* =====================================
   SHARED PANEL STYLES
===================================== */

const panelClasses = `
  relative box-border flex
  h-auto min-h-0 w-full flex-none
  flex-col items-stretch justify-start

  gap-[18px]
  overflow-hidden
  rounded-[20px]
  border border-white/[0.12]
  p-[18px]

  min-[769px]:h-screen
  min-[769px]:min-h-screen
min-[769px]:w-screen
min-[769px]:min-w-[100vw]
min-[769px]:flex-[0_0_100vw]

  min-[769px]:flex-row
  min-[769px]:items-center
  min-[769px]:justify-center
  min-[769px]:gap-[clamp(32px,4vw,90px)]

  min-[769px]:rounded-none
  min-[769px]:border-0

  min-[769px]:px-[clamp(24px,5vw,120px)]
  min-[769px]:py-0

  min-[1025px]:gap-[clamp(40px,4vw,96px)]

  min-[2000px]:gap-[clamp(60px,4vw,120px)]
  min-[2000px]:px-[clamp(80px,7vw,180px)]
`;

const projectBackgrounds = {
  1: "min-[769px]:bg-[linear-gradient(to_right,transparent,#67366d)]",
  2: "min-[769px]:bg-[linear-gradient(to_right,transparent,#944261)]",
  3: "min-[769px]:bg-[linear-gradient(to_right,#4e879c,#ab90ca)]",
  4: "min-[769px]:bg-[linear-gradient(to_right,#4e879c,#212953)]",
  5: "min-[769px]:bg-[linear-gradient(to_right,#4e879c,#c9aeae)]",
};

/* =====================================
   PORTFOLIO INTRODUCTION
===================================== */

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
      <span
        key={`${word}-${index}`}
        className="
          inline-flex overflow-hidden
          pt-[0.05em] pr-[0.04em] pb-[0.14em]
          mb-[-0.14em]
        "
      >
        <motion.span
          className="block whitespace-nowrap"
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
    <section
      ref={ref}
      className={`
        pItem pIntro
        ${panelClasses}

        relative flex-col
        items-start justify-center

        bg-[radial-gradient(circle_at_82%_25%,rgba(163,110,207,0.3),transparent_32%),linear-gradient(135deg,#2b2337,#65406d)]

        px-[clamp(32px,8vw,140px)]
        py-[clamp(32px,8vw,140px)]

        max-[768px]:min-h-[26svh]
        max-[768px]:rounded-[20px]
        max-[768px]:px-[22px]
        max-[768px]:py-[34px]
        max-[768px]:pb-[60px]

        min-[769px]:flex-col
        min-[769px]:items-start
        min-[769px]:justify-center

        min-[769px]:px-[clamp(32px,8vw,140px)]
        min-[769px]:py-[clamp(32px,8vw,140px)]
      `}
    >
      {/* Decorative content */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-[linear-gradient(120deg,rgba(255,255,255,0.025),transparent_55%)]
        "
      />

      <div className="relative z-[1] w-[min(100%,1450px)] 3xl:w-[min(110%,2000px)]">
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="
            mb-[clamp(24px,4vh,44px)]
            flex items-center gap-3

            text-[12px] font-semibold
            uppercase tracking-[0.24em]
            text-[#c8b6ec]

            max-[768px]:mb-7
            max-[768px]:text-[10px]
        "
        >
          <span
            aria-hidden="true"
            className="
              h-2 w-2 shrink-0
              rounded-full bg-[#a98de0]
              shadow-[0_0_14px_rgba(169,141,224,0.8)]
            "
          />

          {t("portfolioIntroEyebrow")}
        </motion.span>

        {/* Main title */}
        <h1
          aria-label={t("portfolioIntroTitle")}
          className="
            flex max-w-[1400px]
            flex-wrap items-baseline

            gap-x-[0.22em]

            text-[clamp(76px,11vw,184px)]
            font-bold leading-[0.95]
            tracking-[-0.065em]
            3xl:text-[clamp(106px,18vw,354px)]

            max-[768px]:gap-x-[0.15em]
            max-[768px]:text-[clamp(48px,14vw,88px)]
            max-[768px]:leading-[0.96]
            max-[768px]:tracking-[-0.07em]
          "
        >
          {renderWords(titleWords, 0.25, 0.16)}
        </h1>

        {/* Subtitle */}
        <p
          aria-label={t("portfolioIntroSubtitle")}
          className="
            mt-[clamp(24px,3vw,46px)]

            flex max-w-[1100px]
            flex-wrap gap-x-[0.23em]

            text-[clamp(25px,3.5vw,56px)]
            font-light leading-[1.2]
            tracking-[-0.035em]
            text-white/[0.78]

            max-[768px]:mt-6
            max-[768px]:gap-x-[0.2em]
            max-[768px]:text-[clamp(22px,6vw,34px)]
          "
        >
          {renderWords(subtitleWords, 0.85, 0.075)}
        </p>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.5, delay: 1.65 }}
          className="
            mt-[clamp(40px,7vh,75px)]
            flex items-center gap-3

            text-[11px] font-semibold
            uppercase tracking-[0.18em]
            text-white/[0.55]

            max-[768px]:mt-[42px]
            max-[768px]:text-[9px]
            max-[768px]:tracking-[0.13em]
          "
        >
          <span className="h-[7px] w-[7px] rounded-full bg-[#a98de0]" />

          {t("portfolioIntroHint")}

          <span
            className="
              ml-[5px] text-xl text-[#c8b6ec]
              animate-[portfolioArrow_1.5s_ease-in-out_infinite]
            "
          >
            ↓
          </span>
        </motion.div>
      </div>

      {/* Project index */}
      <div
        aria-hidden="true"
        className="
          absolute bottom-[clamp(26px,5vh,65px)]
          right-[clamp(28px,6vw,100px)]

          text-[13px] font-semibold
          tracking-[0.15em]
          text-white/50

          max-[768px]:right-[22px]
          max-[768px]:bottom-5
          max-[768px]:text-[11px]
        "
      >
        01 <span className="mx-[5px] text-[#c8b6ec]">/</span>{" "}
        {String(projectCount).padStart(2, "0")}
      </div>
    </section>
  );
};

/* =====================================
   INDIVIDUAL PROJECT
===================================== */

const ListItem = ({ item, scrollVelocity }) => {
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

  // =====================================
  // 3D CARD TILT / PARALLAX
  // =====================================

  // Normalized pointer coordinates (0 to 1).
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  // Smooth the mouse movement.
  const smoothX = useSpring(pointerX, {
    stiffness: 180,
    damping: 22,
    mass: 0.35,
  });

  const smoothY = useSpring(pointerY, {
    stiffness: 180,
    damping: 22,
    mass: 0.35,
  });

  // Card rotation.
  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);

  const rotateY = useTransform(smoothX, [0, 1], [-14, 14]);

  // Background image parallax.
  const imageX = useTransform(smoothX, [0, 1], [4, -4]);
  const imageY = useTransform(smoothY, [0, 1], [3, -3]);

  // Track mouse position.
  const handleCardPointerMove = (event) => {
    // Disable tilt on touch and non-mouse pointers.
    if (event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    pointerX.set(Math.max(0, Math.min(1, x)));
    pointerY.set(Math.max(0, Math.min(1, y)));
  };

  // Smoothly return everything to neutral.
  const handleCardPointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  // =====================================
  // DESKTOP SCROLL PARALLAX
  // =====================================

  // This value affects the image, never the card frame.
  const scrollImageOffset = useMotionValue(0);

  const smoothScrollImageOffset = useSpring(scrollImageOffset, {
    stiffness: 65,
    damping: 20,
    mass: 0.7,
  });

  useEffect(() => {
    // No scroll parallax on mobile or when reduced motion is requested.
    if (
      isMobile ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      scrollImageOffset.set(0);
      return;
    }

    const unsubscribe = scrollVelocity.on("change", (velocity) => {
      // Normalize velocity and limit movement to 18px.
      const normalized = Math.max(-1, Math.min(1, velocity / 1400));

      // Downward scrolling = right.
      // Upward scrolling = left.
      scrollImageOffset.set(normalized * 18);
    });

    return () => {
      unsubscribe();
      scrollImageOffset.set(0);
    };
  }, [isMobile, scrollVelocity, scrollImageOffset]);

  // Combine mouse parallax and scroll parallax.
  // Both transformations affect the screenshot only.
  const imageTranslateX = useTransform(
    [imageX, smoothScrollImageOffset],
    ([mouseOffset, scrollOffset]) => mouseOffset + scrollOffset,
  );

  return (
    <div
      ref={ref}
      data-project={item.id}
      className={`
        pItem project-item
        ${panelClasses}
        min-[769px]:relative
        min-[769px]:isolate
        min-[769px]:pl-2

        bg-[rgba(255,255,255,0.07)]

        ${projectBackgrounds[item.id]}
      `}
    >
      {/* =====================================
    3D PROJECT IMAGE
===================================== */}

      <motion.div
        variants={imageAnimation}
        initial="initial"
        animate={isInView ? "animate" : "initial"}
        style={{
          perspective: 800,
        }}
        className="
    pImg
    relative isolate

    aspect-[16/9] w-full
    max-h-[260px]

    min-[769px]:h-auto
    min-[769px]:max-h-[65vh]
    min-[769px]:min-w-0
    min-[769px]:flex-[0_1_40%]
    min-[769px]:aspect-[16/10]
    min-[769px]:w-[40%]
    min-[769px]:max-w-[760px]

    min-[1025px]:flex-[0_1_auto]
    min-[1025px]:w-[min(40%,760px)]
    min-[1025px]:max-h-[min(62vh,700px)]

    min-[2000px]:basis-[42%]
    min-[2000px]:w-[42%]
    min-[2000px]:max-w-[900px]
    min-[2000px]:max-h-[68vh]
  "
      >
        <motion.div
          onPointerMove={handleCardPointerMove}
          onPointerLeave={handleCardPointerLeave}
          onPointerCancel={handleCardPointerLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="
    group absolute inset-0
    overflow-hidden rounded-[14px]
    bg-[#211d30]

    ring-1 ring-white/15
    will-change-transform

    min-[769px]:rounded-[20px]
  "
        >
          {/* Screenshot */}
          <motion.img
            src={item.img}
            alt={item.title}
            draggable="false"
            style={{
              x: imageTranslateX,
              y: imageY,
            }}
            whileHover={{
              scale: 1.04,
            }}
            transition={{
              duration: 0.7,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="
  absolute left-[-2%] top-[-2%]
  block h-[106%] w-[104%]
  object-cover
  select-none
  will-change-transform
"
          />

          {/* Project number */}
          <div
            className="
      pointer-events-none
      absolute left-5 top-5 z-10

      rounded-full
      border border-white/20
      bg-[#211d30]/65

      px-3 py-2

      text-[10px] font-semibold
      tracking-[0.16em]
      text-white/90

      backdrop-blur-md
    "
          >
            PROJECT / {String(item.id).padStart(2, "0")}
          </div>

          {/* Preview button: same destination as View Project */}
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Preview ${item.title}`}
            className="
      absolute bottom-5 right-5 z-20

      flex items-center gap-3

      translate-y-2 opacity-0

      rounded-xl
      border border-white/20
      bg-[#795dbb]/90

      px-5 py-3

      text-xs font-semibold
      uppercase tracking-[0.12em]
      text-white

      backdrop-blur-md

      transition-all duration-300

      group-hover:translate-y-0
      group-hover:opacity-100

      hover:bg-[#9475d0]

      focus-visible:translate-y-0
      focus-visible:opacity-100
      focus-visible:outline-2
      focus-visible:outline-white
      focus-visible:outline-offset-2

      max-[768px]:hidden
    "
          >
            Preview
            <span
              aria-hidden="true"
              className="
        text-base
        transition-transform duration-300

        group-hover:translate-x-1
        group-hover:-translate-y-1
      "
            >
              ↗
            </span>
          </a>
        </motion.div>
      </motion.div>

      {/* Project information */}
      <motion.div
        variants={textAnimation}
        initial="initial"
        animate={isInView ? "animate" : "initial"}
        className="
    pText
    flex w-full flex-col gap-[14px]

    min-[769px]:min-w-0
    min-[769px]:flex-[0_1_40%]
    min-[769px]:gap-6
    min-[769px]:w-[40%]
    min-[769px]:max-w-[620px]

    min-[1025px]:flex-[0_1_auto]
    min-[1025px]:w-[min(35%,620px)]

    min-[2000px]:basis-[38%]
    min-[2000px]:w-[38%]
    min-[2000px]:max-w-[760px]
  "
      >
        {/* Project identification */}
        <div
          className="
      flex items-center gap-3

      text-[10px] font-semibold
      uppercase tracking-[0.2em]
      text-[#e0c7f2]/80

      min-[769px]:text-xs
    "
        >
          <span className="h-px w-8 bg-[#d4b5ec]" />
          SELECTED PROJECT / {String(item.id).padStart(2, "0")}
        </div>

        {/* Title */}
        <motion.h1
          variants={textAnimation}
          className="
      text-[clamp(23px,6vw,32px)]
      font-bold leading-[1.2]
      tracking-[-0.035em]

      min-[769px]:text-[clamp(36px,2.5vw,60px)]
      min-[769px]:leading-[1.15]

      min-[1025px]:text-[clamp(36px,2.2vw,56px)]

      min-[2000px]:text-[clamp(48px,2.5vw,68px)]
    "
        >
          {item.title}
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={textAnimation}
          className="
      text-[14px] font-light
      leading-[1.7]
      text-white/80

      min-[769px]:max-w-[62ch]
      min-[769px]:text-[clamp(15px,0.9vw,20px)]
      min-[769px]:leading-[1.8]

      min-[1025px]:text-[clamp(15px,0.85vw,19px)]

      min-[2000px]:text-[clamp(18px,0.9vw,22px)]
    "
        >
          {item.desc}
        </motion.p>

        {/* Project link */}
        <motion.a
          variants={textAnimation}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${item.title} on GitHub`}
          className="
      group/link
      flex min-h-11
      self-start items-center gap-4

      rounded-[10px]
      border border-white/10
      bg-[#799bb6]

      px-[22px] py-3

      text-sm font-medium
      text-white

      transition-all duration-300

      hover:bg-[#678ca9]
      hover:shadow-[0_8px_25px_rgba(0,0,0,0.15)]

      min-[769px]:px-5
      min-[1025px]:px-6
    "
        >
          {t("view")}

          <span
            aria-hidden="true"
            className="
        text-base
        transition-transform duration-300
        group-hover/link:translate-x-1
        group-hover/link:-translate-y-1
      "
          >
            ↗
          </span>
        </motion.a>
      </motion.div>
    </div>
  );
};

/* =====================================
   PORTFOLIO
===================================== */

const Portfolio = () => {
  const ref = useRef(null);
  const listRef = useRef(null);

  const lenis = useLenis();

  const hasAlignedRef = useRef(false);

  const portfolioEntered = useInView(ref, {
    amount: 0.01,
  });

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

  // Measure the complete horizontal track.
  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");

    const measureLayout = () => {
      setIsMobile(media.matches);

      const list = listRef.current;
      if (!list) return;

      const panels = Array.from(list.querySelectorAll(".pItem"));

      if (!panels.length) return;

      const totalTrackWidth = panels.reduce(
        (total, panel) => total + panel.getBoundingClientRect().width,
        0,
      );

      // Measure the actual panel width instead of using
      // window.innerWidth or documentElement.clientWidth.
      const panelWidth = panels[0].getBoundingClientRect().width;

      // Six panels require five panel-widths of horizontal travel.
      setTravelDistance(Math.max(0, totalTrackWidth - panelWidth));
    };

    measureLayout();

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measureLayout)
        : null;

    const panels = listRef.current?.querySelectorAll(".pItem") ?? [];

    panels.forEach((panel) => observer?.observe(panel));

    window.addEventListener("resize", measureLayout);
    media.addEventListener("change", measureLayout);

    return () => {
      observer?.disconnect();

      window.removeEventListener("resize", measureLayout);
      media.removeEventListener("change", measureLayout);
    };
  }, [items.length]);

  const { scrollYProgress, scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Actual vertical scrolling velocity (pixels per second).
  const scrollVelocity = useVelocity(scrollY);

  const xTranslate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isMobile ? 0 : -travelDistance],
  );

  // Progress indicator visibility.
  const progressOpacity = useTransform(
    scrollYProgress,
    [0, 0.01, 0.99, 1],
    [0, 1, 1, 0],
  );

  // One introduction + five projects.
  const portfolioHeight = isMobile ? "auto" : `${panelCount * 100}vh`;

  useEffect(() => {
    if (
      isMobile ||
      !portfolioEntered ||
      hasAlignedRef.current ||
      !ref.current
    ) {
      return;
    }

    hasAlignedRef.current = true;

    const animationFrame = requestAnimationFrame(() => {
      if (!ref.current) return;

      if (lenis) {
        lenis.scrollTo(ref.current, {
          offset: 0,
          duration: 0.8,
        });
      } else {
        const targetTop =
          window.scrollY + ref.current.getBoundingClientRect().top;

        window.scrollTo({
          top: targetTop,
          behavior: "smooth",
        });
      }
    });

    return () => cancelAnimationFrame(animationFrame);
  }, [portfolioEntered, isMobile, lenis]);

  return (
    <div
      ref={ref}
      id="portfolio"
      style={{ height: portfolioHeight }}
      className="
      portfolio relative ml-0
      h-auto min-h-0 w-full

      px-0 pt-[30px] pb-10

      min-[769px]:ml-[calc(50%_-_50vw)]
      min-[769px]:w-screen
      min-[769px]:max-w-none
      min-[769px]:overflow-clip

      min-[769px]:pt-0
      min-[769px]:pb-0
    "
    >
      {/* Panels */}
      <motion.div
        ref={listRef}
        style={{ x: xTranslate }}
        className="
          pList
          relative top-auto left-auto
          flex h-auto w-full
          flex-col gap-[18px]

          min-[769px]:sticky
          min-[769px]:top-0
          min-[769px]:left-0
          min-[769px]:h-screen
          min-[769px]:w-max
          min-[769px]:flex-row
          min-[769px]:flex-nowrap
          min-[769px]:gap-0
        "
      >
        <PortfolioIntro projectCount={items.length} />

        {items.map((item) => (
          <ListItem item={item} key={item.id} scrollVelocity={scrollVelocity} />
        ))}
      </motion.div>

      {/* Scroll progress */}
      <motion.div
        className="
          pProgress
          pointer-events-none fixed
          bottom-[8vh]
          left-[clamp(16px,1.2vw,29px)]
          z-[50]

          h-20 w-20

          max-[1024px]:bottom-[60px]
          max-[1024px]:left-full

          max-[768px]:hidden
        "
        style={{ opacity: progressOpacity }}
      >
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
