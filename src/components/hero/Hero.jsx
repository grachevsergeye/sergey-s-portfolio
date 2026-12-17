import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { useTranslation } from "react-i18next";
import { useLenis } from "lenis/react";

import "../lang/i18n";

import Speech from "./Speech";
import Shape from "./Shape";
import GemContainer from "./gem/GemContainer";
import LanguageSwitcher from "../lang/LanguageSwitcher";

import "./hero.css";

const awardVariants = {
  initial: {
    x: -100,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.2,
    },
  },
};

const followVariants = {
  initial: {
    y: -100,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.2,
    },
  },
};

const Hero = () => {
  const { t } = useTranslation();
  const lenis = useLenis();

  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Full-height parallax, directly synchronized with scrolling.
  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", shouldReduceMotion ? "0%" : "100%"],
  );

  const rolesText = t("roles")
    .split("\n")
    .map((line, index) => (
      <React.Fragment key={index}>
        {line}
        <br />
      </React.Fragment>
    ));

  const scrollToServices = (event) => {
    event.preventDefault();

    const target = document.getElementById("services");

    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, {
        offset: 0,
        duration: 1.1,
      });
    } else {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div
      ref={heroRef}
      className="
        hero relative isolate mx-auto flex
        h-full w-full max-w-full
        items-stretch justify-center overflow-hidden

        max-[768px]:h-auto
        max-[768px]:min-h-svh
        max-[768px]:flex-col
        max-[768px]:flex-none
        max-[768px]:justify-start
        max-[768px]:gap-5
        max-[768px]:overflow-visible
        max-[768px]:px-1
        max-[768px]:pt-[82px]
        max-[768px]:pb-6
      "
    >
      {/* Language switcher */}
      <motion.div
        className="
          language-switcher absolute left-[15px] top-3 z-[1000]
          max-[768px]:hidden
        "
      >
        <LanguageSwitcher />
      </motion.div>

      {/* LEFT SECTION */}
      <div
        className="
          hSection left
          flex h-full w-[40%] flex-[0_0_40%]
          flex-col justify-between

          max-[768px]:h-auto
          max-[768px]:min-h-0
          max-[768px]:w-full
          max-[768px]:flex-none
          max-[768px]:items-start
          max-[768px]:justify-start
          max-[768px]:gap-5
          max-[768px]:relative
          max-[768px]:z-[1]
          max-[768px]:text-left
        "
      >
        {/* TITLE */}
        <motion.h1
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="
            hTitle mt-16 text-[40px] text-accent

            max-[1536px]:text-[32px]
            max-[1280px]:text-[clamp(28px,3vw,38px)]
            max-[1024px]:text-[30px]

            max-[768px]:mt-0
            max-[768px]:mb-4
            max-[768px]:max-w-[620px]
            max-[768px]:text-[clamp(30px,8vw,44px)]
            max-[768px]:leading-[1.12]

            max-[380px]:text-[29px]

            min-[2000px]:mt-16
            min-[2000px]:text-[50px]
          "
        >
          <span
            dangerouslySetInnerHTML={{
              __html: t("hey"),
            }}
          />

          <br />

          <span className="text-white">{t("full")}</span>
        </motion.h1>

        {/* AWARDS */}
        <motion.div
          variants={awardVariants}
          initial="initial"
          animate="animate"
          className="
            awards w-[40%]

            max-[1280px]:w-[65%]
            max-[1024px]:w-full

            max-[768px]:mt-3

            min-[2000px]:mb-64
          "
        >
          <motion.h2
            variants={awardVariants}
            className="
              max-[768px]:text-[clamp(18px,4.5vw,23px)]
              max-[768px]:leading-[1.25]

              min-[2000px]:my-4
              min-[2000px]:text-[34px]
              min-[2000px]:text-[#ddd]
            "
          >
            {t("nice")}
            {t("fulls")}
          </motion.h2>

          <motion.p
            variants={awardVariants}
            className="
              my-4 text-[14px] text-[#ddd]

              min-[2000px]:my-4
              min-[2000px]:text-[24px]
            "
          >
            {t("tech")}
          </motion.p>

          <motion.div
            variants={awardVariants}
            className="
              awardList flex gap-2
              max-[1024px]:flex-wrap
            "
          >
            {[
              ["react.png", "React"],
              ["node.png", "Node.js"],
              ["mongodb.png", "MongoDB"],
              ["figma.png", "Figma"],
              ["ex.png", "Express"],
              ["tailwind.png", "Tailwind CSS"],
            ].map(([image, name]) => (
              <motion.img
                key={name}
                variants={awardVariants}
                src={`/${image}`}
                alt={name}
                className="
      h-[50px] w-[50px] rounded-[40%]
      bg-white p-2

      max-[1024px]:h-[42px]
      max-[1024px]:w-[42px]
      max-[1024px]:p-[6px]

      min-[2000px]:h-[60px]
      min-[2000px]:w-[60px]
      min-[2000px]:p-2
    "
              />
            ))}
          </motion.div>
        </motion.div>

        {/* SCROLL INDICATOR */}
        <motion.div
          animate={{ y: [0, 0], opacity: [0, 1, 0] }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
          className="
            scroll mb-[50px] w-max cursor-pointer
            max-[768px]:hidden
          "
        >
          <a
            href="#services"
            aria-label="Scroll to services"
            onClick={scrollToServices}
          >
            <motion.svg
              width="60px"
              height="60px"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ rotateX: 0 }}
              animate={{ rotateX: [0, -10, 0] }}
              transition={{
                duration: 2,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              style={{
                transformStyle: "preserve-3d",
                transformOrigin: "bottom center",
              }}
            >
              <rect
                x="10"
                y="40"
                width="44"
                height="8"
                fill="#795dbb"
                rx="2"
                stroke="white"
                strokeWidth="1"
              />

              <motion.rect
                x="14"
                y="16"
                width="36"
                height="24"
                rx="2"
                fill="#795dbb"
                stroke="white"
                strokeWidth="1"
              />
            </motion.svg>
          </a>
        </motion.div>
      </div>

      {/* RIGHT SECTION */}
      <div
        className="
          hSection right
          flex h-full w-[40%] flex-[0_0_40%]
          flex-col items-end justify-between

          max-[768px]:relative
          max-[768px]:h-0
          max-[768px]:min-h-0
          max-[768px]:w-full
          max-[768px]:flex-none
          max-[768px]:p-0

          min-[769px]:mr-0

          min-[2000px]:mt-80
          min-[2000px]:h-[78%]
        "
      >
        {/* SOCIAL LINKS */}
        <motion.div
          variants={followVariants}
          initial="initial"
          animate="animate"
          className="
            follow flex flex-col gap-[10px]
            rounded-br-[10px]
            bg-accent p-3

            max-[768px]:hidden

            min-[2000px]:gap-3
            min-[2000px]:p-3

            min-[2000px]:absolute
            min-[2000px]:top-0
            min-[2000px]:right-[30px]
            min-[2000px]:left-auto
            min-[2000px]:z-20
            min-[2000px]:mr-0
          "
        >
          {[
            ["github.png", "GitHub", "https://github.com/grachevsergeye"],
            ["tg.png", "Telegram", "https://t.me/grachevsergeye"],
            [
              "instagram.png",
              "Instagram",
              "https://www.instagram.com/grachevsergeyee",
            ],
            ["whatsapp.png", "WhatsApp", "https://wa.me/79515568959"],
          ].map(([image, name, href]) => (
            <motion.a
              key={name}
              variants={followVariants}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label={name}
            >
              <img
                src={`/${image}`}
                alt=""
                className="
                  h-[18px] w-[18px]
                  min-[2000px]:h-5
                  min-[2000px]:w-5
                "
              />
            </motion.a>
          ))}

          <motion.div
            variants={followVariants}
            className="followTextContainer h-5 w-5"
          >
            <div
              className="
                followText flex h-full w-max
                ml-[-2.7rem] mt-[2.5rem] translate-y-[0px]
                rotate-90 items-center
                rounded-br-[10px]
                bg-accent-strong px-2 text-xs
              "
            >
              {t("cof")}
            </div>
          </motion.div>
        </motion.div>

        {/* SPEECH BUBBLE */}
        <Speech />

        {/* ANIMATION / CERTIFICATE */}
        <motion.div
          className="
            certificate flex w-[25%]
            flex-col items-center
            text-center font-light
            leading-6 text-white

            max-[768px]:hidden

            min-[2000px]:w-[15%]
            min-[2000px]:text-[22px]
          "
        >
          {rolesText}
          <GemContainer />
        </motion.div>

        {/* CONTACT BUTTON */}
        <motion.div
          className="
  contactButton relative
  max-[768px]:absolute
  max-[768px]:top-90
  max-[768px]:left-0
  max-[768px]:z-[3]
"
          animate={{ rotate: [0, 360] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <a
            href="#contact"
            className="
              contactLink cursor-pointer
              mb-[50px]

              max-[768px]:mb-0
              max-[768px]:block
            "
          >
            <svg
              viewBox="0 0 200 200"
              width="150"
              height="150"
              className="
                h-[150px] w-[150px]

                max-[768px]:h-[92px]
                max-[768px]:w-[92px]

                max-[380px]:h-[82px]
                max-[380px]:w-[82px]
              "
            >
              <circle cx="100" cy="100" r="90" fill="white" />

              <path
                id="innerCirclePath"
                fill="none"
                d="M 100,100 m -60,0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0"
              />

              <text className="circleText text-[20px] tracking-[3px] max-[768px]:text-[18px] max-[768px]:tracking-[2px]">
                <textPath href="#innerCirclePath">{t("hire")} •</textPath>
              </text>

              <text className="circleText text-[20px] tracking-[3px] max-[768px]:text-[18px] max-[768px]:tracking-[2px]">
                <textPath href="#innerCirclePath" startOffset="44%">
                  {t("con")} •
                </textPath>
              </text>
            </svg>

            {/* Previously requested: no arrow on mobile */}
            <div
              className="
                arrow absolute inset-0
                m-auto flex h-20 w-20
                items-center justify-center

                max-[768px]:hidden
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="50"
                height="50"
                fill="none"
                stroke="black"
                strokeWidth="2"
              >
                <line x1="6" y1="18" x2="18" y2="6" />
                <polyline points="9 6 18 6 18 15" />
              </svg>
            </div>
          </a>
        </motion.div>
      </div>

      {/* BACKGROUND / THREE.JS SHAPE / PORTRAIT */}
      <div
        className="
          bg absolute left-0 top-0
          z-[-1] h-full w-full

          max-[768px]:top-auto
          max-[768px]:bottom-0
          max-[768px]:left-1/2
          max-[768px]:z-0
          max-[768px]:h-[52%]
          max-[768px]:w-screen
          max-[768px]:-translate-x-1/2
          max-[768px]:overflow-hidden
          max-[768px]:pointer-events-none
        "
      >
        <Canvas className="block h-full w-full">
          <Suspense fallback="loading...">
            <Shape />
          </Suspense>
        </Canvas>

        <div
          className="
            hImg absolute bottom-0
            right-0 left-[70px]
            m-auto h-[105%] w-max

            max-[768px]:right-5
            max-[768px]:left-auto
            max-[768px]:m-0
            max-[768px]:h-[min(48svh,380px)]
            max-[768px]:w-auto
            max-[768px]:opacity-[0.85]

            max-[380px]:right-7
          "
        >
          <motion.img
            src="/me2.png"
            alt=""
            style={{
              y: portraitY,
            }}
            className="
    h-full w-full object-cover
    will-change-transform

    max-[768px]:h-full
    max-[768px]:w-auto
    max-[768px]:max-w-none
    max-[768px]:object-contain
    max-[768px]:object-[right_bottom]
  "
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
