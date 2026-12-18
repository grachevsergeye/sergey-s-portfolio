import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { useTranslation } from "react-i18next";
import { useLenis } from "lenis/react";

import "../lang/i18n";

import ComputerModelContainer from "./computer/ComputerModelContainer";
import PizzaModelContainer from "./pizza/PizzaModelContainer";
import MugcoffeeContainer from "./coffee/MugcoffeeContainer";

import Counter from "./Counter";
import "./services.css";

const textVariants = {
  initial: {
    x: -90,
    y: 35,
    scale: 0.9,
    opacity: 0,
  },

  animate: {
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,

    transition: {
      duration: 1.05,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const listVariants = {
  initial: {
    opacity: 1,
  },

  animate: {
    opacity: 1,

    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.2,
    },
  },
};

const serviceItemVariants = {
  initial: {
    x: -100,
    y: 25,
    scale: 0.92,
    opacity: 0,
  },

  animate: {
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,

    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const counterVariants = {
  initial: {
    x: -45,
    y: 20,
    scale: 0.96,
    opacity: 0,
  },

  animate: {
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,

    transition: {
      duration: 0.8,
      delay: 0.15,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const Services = () => {
  const { t } = useTranslation();

  const [currentServiceId, setCurrentServiceId] = useState(1);

  const ref = useRef(null);

  const lenis = useLenis();

  const hasAlignedRef = useRef(false);

  // Detect when Services starts entering the viewport.
  const sectionEntered = useInView(ref, {
    amount: 0.01,
  });

  // Detect mobile/desktop.
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 768px)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");

    const update = () => setIsMobile(media.matches);

    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  // Automatically align Services with the top of the viewport.
  useEffect(() => {
    if (isMobile || !sectionEntered || hasAlignedRef.current || !ref.current) {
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
  }, [sectionEntered, isMobile, lenis]);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.12,
  });

  const services = [
    {
      id: 1,
      img: "/service1.png",
      title: t("web"),
      counter: 12,
    },
    {
      id: 2,
      img: "/service2.png",
      title: t("mod"),
      counter: 3,
    },
    {
      id: 3,
      img: "/service3.png",
      title: t("brand"),
      counter: 7,
    },
  ];

  return (
    <div
      ref={ref}
      className="
        services flex h-full w-full
        overflow-hidden

        min-[769px]:min-h-screen
        min-[769px]:items-stretch
        min-[769px]:gap-[clamp(12px,1.5vw,28px)]
min-[769px]:px-[clamp(20px,2.5vw,44px)]

        max-[768px]:h-auto
        max-[768px]:min-h-svh
        max-[768px]:flex-col
        max-[768px]:items-stretch
        max-[768px]:justify-start
        max-[768px]:gap-3
        max-[768px]:overflow-hidden
        max-[768px]:px-4
        max-[768px]:pt-7

min-[2000px]:gap-[clamp(20px,1.5vw,40px)]
min-[2000px]:px-[clamp(48px,4vw,96px)]
      "
    >
      {/* LEFT SECTION */}
      <div
        className="
  sSection left
  flex w-1/2 min-w-0
  flex-col justify-center

  min-[769px]:flex-[0_1_45%]
  min-[769px]:h-full
  min-[769px]:items-center

  max-[768px]:h-auto
  max-[768px]:w-full
  max-[768px]:min-h-0
  max-[768px]:flex-none
  max-[768px]:justify-start

  min-[2000px]:w-[46%]
  min-[2000px]:basis-[46%]
"
      >
        {/* TITLE */}
        <motion.h1
          variants={textVariants}
          animate={isInView ? "animate" : "initial"}
          className="
            sTitle
            mb-7 mt-0

            text-[clamp(48px,6vw,88px)]
            leading-[1.1]

            max-[768px]:mb-5
            max-[768px]:text-[clamp(38px,8vw,48px)]

            min-[2000px]:mb-[38px]
            min-[2000px]:text-[clamp(76px,5vw,120px)]
          "
        >
          {t("how")}
        </motion.h1>

        {/* SERVICE LIST */}
        <motion.div
          variants={listVariants}
          animate={isInView ? "animate" : "initial"}
          className="
            serviceList
            flex w-full max-w-[620px]
            flex-col gap-4

            max-[768px]:w-full

            min-[2000px]:max-w-[820px]
          "
        >
          {services.map((service) => (
            <motion.div
              variants={serviceItemVariants}
              key={service.id}
              data-active={currentServiceId === service.id}
              onClick={() => setCurrentServiceId(service.id)}
              className="
    service
    flex w-full items-center
    gap-4

    rounded-[20px]
    p-[26px]
    cursor-pointer

    min-[2000px]:gap-6
    min-[2000px]:rounded-3xl
    min-[2000px]:p-[clamp(28px,1.7vw,36px)]
  "
            >
              {/* ICON */}
              <div
                className="
  serviceIcon
  flex h-12 w-12 shrink-0
  items-center justify-center
  rounded-full
  bg-[#795dbb]
  shadow-[0_0_20px_rgba(121,93,187,0.25)]
"
              >
                <img
                  src={service.img}
                  alt=""
                  className="
                    h-6 w-6 object-contain

                    min-[2000px]:h-[30px]
                    min-[2000px]:w-[30px]
                  "
                />
              </div>

              {/* INFORMATION */}
              <div className="serviceInfo min-w-0">
                <h2
                  className="
                    mb-2 text-[18px]
                    font-medium

                    min-[2000px]:text-[clamp(22px,1.2vw,28px)]
                  "
                >
                  {service.title}
                </h2>

                <h3
                  className="
                    text-[13px] font-light

                    min-[2000px]:text-[clamp(15px,0.75vw,18px)]
                  "
                >
                  {service.counter} Projects
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* COUNTERS */}
        <motion.div
  variants={counterVariants}
  animate={isInView ? "animate" : "initial"}
  className="
    counterList
    mt-6 flex w-full
    max-w-[560px]
    items-center justify-between

    max-[768px]:mt-5
    max-[768px]:w-full

    min-[2000px]:mt-10
    min-[2000px]:max-w-[820px]
  "
        >
          <Counter from={0} to={22} text={t("proj")} />
          <Counter from={0} to={22} text={t("happy")} />
        </motion.div>
      </div>

      {/* RIGHT SECTION / 3D MODELS */}
      <div
        className="
  sSection right
  flex w-1/2 min-w-0
  flex-col items-center
  justify-center

  min-[769px]:flex-[0_1_50%]
  min-[769px]:h-full
  min-[769px]:scale-[0.96]
  min-[769px]:origin-center

  [&>*]:h-full
  [&>*]:w-full
  [&>*]:min-h-0

  max-[768px]:mt-auto
  max-[768px]:flex-none
  max-[768px]:h-[clamp(180px,28svh,280px)]
  max-[768px]:min-h-[180px]
  max-[768px]:w-full
  max-[768px]:overflow-hidden

  max-[768px]:scale-100

  min-[2000px]:w-[52%]
  min-[2000px]:basis-[52%]
  min-[2000px]:scale-[0.97]
"
      >
        {currentServiceId === 1 ? (
          <ComputerModelContainer />
        ) : currentServiceId === 2 ? (
          <MugcoffeeContainer />
        ) : (
          <PizzaModelContainer />
        )}
      </div>
    </div>
  );
};

export default Services;
