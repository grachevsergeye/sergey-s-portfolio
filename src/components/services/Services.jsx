
import { useRef, useState } from "react";

import { motion, useInView } from "motion/react";
import { useTranslation } from "react-i18next";

import "../lang/i18n";

import ComputerModelContainer from "./computer/ComputerModelContainer";
import PizzaModelContainer from "./pizza/PizzaModelContainer";
import MugcoffeeContainer from "./coffee/MugcoffeeContainer";

import Counter from "./Counter";
import "./services.css";

const textVariants = {
  initial: {
    x: -100,
    y: -100,
    opacity: 0,
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 1,
    },
  },
};

const listVariants = {
  initial: {
    x: -100,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.5,
    },
  },
};

const Services = () => {
  const { t } = useTranslation();

  const [currentServiceId, setCurrentServiceId] = useState(1);

  const ref = useRef(null);

  const isInView = useInView(ref, {
    margin: "-200px",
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
        min-[769px]:px-[clamp(24px,4vw,64px)]

        max-[768px]:h-auto
        max-[768px]:min-h-svh
        max-[768px]:flex-col
        max-[768px]:items-stretch
        max-[768px]:justify-start
        max-[768px]:gap-3
        max-[768px]:overflow-hidden
        max-[768px]:px-4
        max-[768px]:pt-7

        min-[2000px]:gap-[clamp(40px,4vw,90px)]
        min-[2000px]:px-[clamp(80px,7vw,160px)]
      "
    >
      {/* LEFT SECTION */}
      <div
        className="
          sSection left
          flex w-1/2 min-w-0
          flex-col justify-center

          min-[769px]:h-full
          min-[769px]:items-start

          max-[768px]:h-auto
          max-[768px]:w-full
          max-[768px]:min-h-0
          max-[768px]:flex-none
          max-[768px]:justify-start

          min-[2000px]:w-[44%]
          min-[2000px]:basis-[44%]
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
            flex w-full max-w-[560px]
            flex-col gap-4

            max-[768px]:w-full

            min-[2000px]:max-w-[820px]
          "
        >
          {services.map((service) => (
            <motion.div
              variants={listVariants}
              key={service.id}
              onClick={() => setCurrentServiceId(service.id)}
              className="
                service
                flex w-full items-center
                gap-4

                rounded-[20px]
                bg-[#799bb6]
                p-[30px]

                cursor-pointer

                min-[2000px]:gap-6
                min-[2000px]:rounded-3xl
                min-[2000px]:p-[clamp(32px,2vw,44px)]
              "
            >
              {/* ICON */}
              <div
                className="
                  serviceIcon
                  flex h-12 w-12
                  shrink-0 items-center
                  justify-center

                  rounded-full
                  bg-accent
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
        <div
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
        </div>
      </div>

      {/* RIGHT SECTION / 3D MODELS */}
      <div
        className="
          sSection right
          flex w-1/2 min-w-0
          flex-col items-center
          justify-center

          min-[769px]:h-full

          [&>*]:h-full
          [&>*]:w-full
          [&>*]:min-h-0

          max-[768px]:mt-auto
          max-[768px]:flex-none
          max-[768px]:h-[clamp(180px,28svh,280px)]
          max-[768px]:min-h-[180px]
          max-[768px]:w-full
          max-[768px]:overflow-hidden

          min-[2000px]:w-[56%]
          min-[2000px]:basis-[56%]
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