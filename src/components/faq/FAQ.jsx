import { useRef, useState } from "react";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

import { useTranslation } from "react-i18next";

import "../lang/i18n";

const FAQ = () => {
  const { t } = useTranslation();

  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.1,
  });

  const shouldReduceMotion = useReducedMotion();

  // Multiple questions can remain open simultaneously.
  const [openItems, setOpenItems] = useState(["cost"]);

  const faqItems = [
    {
      id: "projects",
      question: t("faqQuestion1"),
      answer: t("faqAnswer1"),
    },
    {
      id: "process",
      question: t("faqQuestion2"),
      answer: t("faqAnswer2"),
    },
    {
      id: "responsive",
      question: t("faqQuestion3"),
      answer: t("faqAnswer3"),
    },
    {
      id: "redesign",
      question: t("faqQuestion4"),
      answer: t("faqAnswer4"),
    },
    {
      id: "technology",
      question: t("faqQuestion5"),
      answer: t("faqAnswer5"),
    },
    {
      id: "changes",
      question: t("faqQuestion6"),
      answer: t("faqAnswer6"),
    },
    {
      id: "timeline",
      question: t("faqQuestion7"),
      answer: t("faqAnswer7"),
    },
    {
      id: "cost",
      question: t("faqQuestion8"),
      answer: t("faqAnswer8"),
    },
  ];

  const toggleItem = (id) => {
    setOpenItems((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const revealTransition = {
    duration: shouldReduceMotion ? 0 : 0.65,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <div
      ref={sectionRef}
      className="
    relative isolate w-full overflow-hidden
    bg-[#17131b] text-[#f4f0fa]

    py-[clamp(80px,10vw,150px)]

    max-[768px]:py-16
  "
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="
    pointer-events-none absolute inset-0 z-0
    bg-[radial-gradient(ellipse_at_75%_35%,rgba(161,123,229,0.20),transparent_55%)]
  "
      />

      <div
        className="
          relative z-10 mx-auto grid w-full
          max-w-[1550px] grid-cols-1

          gap-14
          px-[clamp(22px,7vw,120px)]

          min-[769px]:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)]
          min-[769px]:items-start
          min-[769px]:gap-[clamp(55px,9vw,150px)]

          max-[768px]:gap-10
        "
      >
        {/* LEFT INTRODUCTION */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -45, y: 15 }}
          animate={
            isInView
              ? { opacity: 1, x: 0, y: 0 }
              : { opacity: 0, x: -45, y: 15 }
          }
          transition={revealTransition}
          className="
            flex flex-col items-start

            min-[769px]:pt-8
          "
        >
          {/* Eyebrow */}
          <div
            className="
              mb-7 flex items-center gap-3

              text-[10px] font-semibold
              uppercase tracking-[0.22em]
              text-white/50
            "
          >
            <span
              className="
                h-2 w-2 rounded-full
                bg-accent-strong
                shadow-[0_0_12px_rgba(121,93,187,0.7)]
              "
            />

            {t("faqEyebrow")}
          </div>

          {/* Heading */}
          <h2
            className="
              max-w-[550px]
              text-[clamp(48px,6vw,92px)]
              font-bold leading-[0.98]
              tracking-[-0.055em]

              max-[768px]:text-[clamp(46px,12vw,72px)]
            "
          >
            <span className="block">{t("faqTitle")}</span>

            <span
              className="
                block font-serif font-normal italic
                tracking-[-0.055em]
                text-accent-light
              "
            >
              {t("faqTitleAccent")}
            </span>
          </h2>

          {/* Description */}
          <p
            className="
              mt-7 max-w-[420px]
              text-[15px] font-light
              leading-[1.8] text-white/65

              min-[769px]:text-[17px]

              max-[768px]:mt-5
            "
          >
            {t("faqDescription")}
          </p>

          {/* Contact link */}
          <div
            className="
              mt-10 w-full max-w-[380px]
              border-t border-white/15
              pt-6
            "
          >
            <p className="text-sm text-white/50">{t("faqContactPrompt")}</p>

            <a
              href="#contact"
              className="
                group mt-2 inline-flex
                items-center gap-2

                text-[15px] font-medium
                text-white

                transition-colors duration-200
                hover:text-accent-light

                focus-visible:rounded
                focus-visible:outline-2
                focus-visible:outline-accent-light
                focus-visible:outline-offset-4
              "
            >
              {t("faqContactLink")}

              <span
                aria-hidden="true"
                className="
                  inline-block
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              >
                ↗
              </span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT ACCORDION */}
        <div
          className="
            flex min-w-0 flex-col
            border-t border-white/20
          "
        >
          {faqItems.map((item, index) => {
            const isOpen = openItems.includes(item.id);

            const questionId = `faq-question-${item.id}`;
            const answerId = `faq-answer-${item.id}`;

            return (
              <motion.article
                key={item.id}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, x: 38, y: 12, scale: 0.985 }
                }
                animate={
                  isInView
                    ? { opacity: 1, x: 0, y: 0, scale: 1 }
                    : { opacity: 0, x: 38, y: 12, scale: 0.985 }
                }
                transition={{
                  ...revealTransition,
                  duration: shouldReduceMotion ? 0 : 0.65,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className="
                  relative
                  border-b border-white/15
                  transition-colors duration-300

                  hover:border-accent/60
                "
              >
                <motion.span
                  aria-hidden="true"
                  className="
    pointer-events-none
    absolute inset-y-0 left-0
    w-[2px]
    origin-top
    bg-[#a17be5]
  "
                  animate={{
                    scaleY: isOpen ? 1 : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
                {/* QUESTION BUTTON */}
                <button
                  id={questionId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleItem(item.id)}
                  className="
  group flex w-full
  items-start gap-5
  appearance-none border-0
  bg-transparent p-0
  font-[inherit] text-inherit
  text-left cursor-pointer
  shadow-none outline-none

  py-[25px]

  min-[769px]:items-center
  min-[769px]:gap-8
  min-[769px]:py-[30px]

  focus-visible:outline-2
  focus-visible:outline-accent-light
  focus-visible:outline-offset-[-3px]
"
                >
                  {/* Number */}
                  <span
                    className={`
                      mt-1 shrink-0
                      text-[10px] font-semibold
                      tracking-[0.12em]
                      ml-1.5

                      min-[769px]:mt-0
                      min-[769px]:ml-2
                      min-[769px]:text-xs

                      ${isOpen ? "text-accent-light" : "text-white/35"}
                    `}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Question */}
                  <span
                    className={`
                      min-w-0 flex-1
                      text-[clamp(16px,1.5vw,23px)]
                      font-medium leading-[1.4]
                      tracking-[-0.025em]
                      transition-colors duration-300

                      ${
                        isOpen
                          ? "text-white"
                          : "text-white/80 group-hover:text-white"
                      }
                    `}
                  >
                    {item.question}
                  </span>

                  {/* Plus / Minus */}
                  <span
                    className={`
                      flex h-9 w-9 shrink-0
                      items-center justify-center
                      rounded-full border

                      transition-all duration-300

                      min-[769px]:h-10
                      min-[769px]:w-10

                      ${
                        isOpen
                          ? "border-accent bg-accent text-white"
                          : "border-white/30 text-white group-hover:border-accent-light group-hover:text-accent-light"
                      }
                    `}
                  >
                    <motion.span
                      animate={{
                        rotate: isOpen ? 45 : 0,
                      }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.25,
                      }}
                      className="
                        block text-[25px]
                        font-light leading-none
                      "
                      aria-hidden="true"
                    >
                      +
                    </motion.span>
                  </span>
                </button>

                {/* ANSWER */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      initial={{
                        height: 0,
                        opacity: 0,
                        y: -6,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        y: -6,
                      }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.35,
                        ease: "easeInOut",
                      }}
                      className="overflow-hidden"
                    >
                      <div
                        className="
                          pb-7 pl-[42px] pr-2

                          min-[769px]:pb-8
                          min-[769px]:pl-[52px]
                          min-[769px]:pr-14
                        "
                      >
                        <p
                          className="
                            max-w-[650px]
                            text-[14px] font-light
                            leading-[1.85]
                            text-white/60

                            min-[769px]:text-[16px]
                          "
                        >
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
