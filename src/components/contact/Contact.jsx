
import emailjs from "@emailjs/browser";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";

import { useTranslation } from "react-i18next";
import "../lang/i18n";

import ContactSvg from "./ContactSvg";

const formVariants = {
  initial: {
    opacity: 1,
  },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const listVariant = {
  initial: {
    x: 100,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const mobileListVariant = {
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

const Contact = () => {
  const ref = useRef(null);
  const form = useRef(null);

  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const { t } = useTranslation();

  const isInView = useInView(ref, {
    margin: "-100px",
    once: true,
  });

  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 768px)").matches
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");

    const update = () => setIsMobile(media.matches);

    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  const itemVariant = isMobile
    ? mobileListVariant
    : listVariant;

  // EmailJS submission
  const sendEmail = async (e) => {
    e.preventDefault();

    if (sending || !form.current) return;

    setSending(true);
    setSuccess(false);
    setError("");

    try {
      const response = await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_PUBLIC_KEY,
        }
      );

      console.log("EmailJS success:", response.status, response.text);

      setSuccess(true);
      form.current.reset();
    } catch (err) {
      console.error("EmailJS submission failed:", {
        status: err.status,
        message: err.text,
        error: err,
      });

      setError(err.text || "Something went wrong!");
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      ref={ref}
      className="
        contact
        flex h-full w-full min-h-0
        items-stretch

        gap-[clamp(24px,5vw,80px)]

        min-[769px]:overflow-clip

        max-[1024px]:gap-5

        max-[768px]:h-auto
        max-[768px]:min-h-svh
        max-[768px]:flex-col
        max-[768px]:gap-7
        max-[768px]:py-[45px]
      "
    >
      {/* =====================================
          FORM SECTION
      ===================================== */}

      <div
        className="
          cSection
          flex h-full min-w-0 flex-1
          flex-col items-center justify-center

          p-5

          max-[1024px]:p-2.5

          max-[768px]:h-auto
          max-[768px]:w-full
          max-[768px]:flex-none
          max-[768px]:items-stretch
          max-[768px]:justify-start
          max-[768px]:p-0
        "
      >
        {/* Contact form */}
        <motion.form
          ref={form}
          onSubmit={sendEmail}
          variants={formVariants}
          initial="initial"
          animate={isInView ? "animate" : "initial"}
          className="
            flex w-[min(100%,620px)]
            flex-col gap-[18px]

            rounded-[30px]
            bg-[rgba(2,2,45,0.066)]

            m-0
            p-[clamp(24px,3vw,45px)]

            max-[1024px]:gap-[14px]
            max-[1024px]:p-6

            max-[768px]:w-full
            max-[768px]:max-w-none
            max-[768px]:gap-4
            max-[768px]:rounded-3xl
            max-[768px]:p-[clamp(20px,5vw,28px)]
          "
        >
          {/* Heading */}
          <motion.h1
            variants={itemVariant}
            className="
              cTitle font-bold

              max-[768px]:text-[clamp(28px,7vw,38px)]
            "
          >
            {t("keep")}
          </motion.h1>

          {/* Name */}
          <motion.div
            variants={itemVariant}
            className="formItem flex flex-col gap-[10px]"
          >
            <label
              htmlFor="contact-name"
              className="text-[13px]"
            >
              {t("name")}
            </label>

            <input
              id="contact-name"
              type="text"
              name="from_name"
              placeholder="Jason Jay"
              autoComplete="name"
              required
              className="
                contact-field
                min-h-[42px] w-full

                rounded-[5px]
                border-0

                bg-white
                p-3

                font-[inherit]
                text-sm text-[#555]

                placeholder:text-[#888]

                outline-none
                focus:ring-2
                focus:ring-[#795dbb]/60

                max-[768px]:p-[13px]
                max-[768px]:text-base
              "
            />
          </motion.div>

          {/* Email */}
          <motion.div
            variants={itemVariant}
            className="formItem flex flex-col gap-[10px]"
          >
            <label
              htmlFor="contact-email"
              className="text-[13px]"
            >
              Email
            </label>

            <input
              id="contact-email"
              type="email"
              name="reply_to"
              placeholder="example@gmail.com"
              autoComplete="email"
              required
              className="
                contact-field
                min-h-[42px] w-full

                rounded-[5px]
                border-0

                bg-white
                p-3

                font-[inherit]
                text-sm text-[#555]

                placeholder:text-[#888]

                outline-none
                focus:ring-2
                focus:ring-[#795dbb]/60

                max-[768px]:p-[13px]
                max-[768px]:text-base
              "
            />
          </motion.div>

          {/* Message */}
          <motion.div
            variants={itemVariant}
            className="formItem flex flex-col gap-[10px]"
          >
            <label
              htmlFor="contact-message"
              className="text-[13px]"
            >
              {t("mess")}
            </label>

            <textarea
              id="contact-message"
              rows={10}
              name="message"
              placeholder={t("write")}
              required
              className="
                contact-field
                min-h-[100px] max-h-[220px]
                w-full resize-y

                rounded-[5px]
                border-0

                bg-white
                p-3

                font-[inherit]
                text-sm text-[#555]

                placeholder:text-[#888]

                outline-none
                focus:ring-2
                focus:ring-[#795dbb]/60

                max-[768px]:min-h-[140px]
                max-[768px]:p-[13px]
                max-[768px]:text-base
              "
            />
          </motion.div>

          {/* Hidden recipient field for EmailJS */}
          <input
            type="hidden"
            name="to_name"
            value="Sergey"
          />

          {/* Submit */}
          <motion.button
            variants={itemVariant}
            type="submit"
            disabled={sending}
            className="
              formButton
              min-h-12

              rounded-[10px]
              border-0
              bg-[#8161b6]

              px-5 py-[14px]

              font-[inherit]
              font-medium text-white

              cursor-pointer
              transition-colors duration-200

              hover:bg-[#724faa]

              disabled:cursor-not-allowed
              disabled:opacity-60

              max-[768px]:min-h-12
            "
          >
            {sending ? "Sending..." : t("s")}
          </motion.button>

          {/* Success / error feedback */}
          {success && (
            <span
              role="status"
              aria-live="polite"
              className="text-sm text-[#79d9a0]"
            >
              Your message has been sent!
            </span>
          )}

          {error && (
            <span
              role="alert"
              className="text-sm text-[#ff8585]"
            >
              {error}
            </span>
          )}
        </motion.form>

        {/* Return to Home */}
        <motion.div
          className="
            homeButton
            mt-4 self-center

            rounded-[10px]
            bg-[#8161b6]

            transition-colors duration-200
            hover:bg-[#724faa]

            max-[768px]:mt-7
          "
        >
          <a
            href="#home"
            className="
              block rounded-[10px]
              px-[22px] py-4

              text-[15px]
              font-medium text-white

              max-[768px]:px-[18px]
              max-[768px]:py-[14px]
            "
          >
            ⬆{t("home")}⬆
          </a>
        </motion.div>
      </div>

      {/* =====================================
          ILLUSTRATION SECTION
      ===================================== */}

      <div
        className="
          cSection
          flex h-[calc(100%-48px)]
          min-w-0 flex-1

          items-center justify-center

          my-6
          overflow-hidden

          rounded-[50%_0]
          bg-[#4141b930]

          p-[clamp(24px,3vw,50px)]

          max-[1024px]:p-5

          max-[768px]:my-0
          max-[768px]:h-auto
          max-[768px]:w-full
          max-[768px]:min-h-[220px]
          max-[768px]:flex-none
          max-[768px]:rounded-[60px_0]
          max-[768px]:p-7

          [&>svg]:h-full
          [&>svg]:w-full
          [&>svg]:max-w-full

          max-[768px]:[&>svg]:h-auto
          max-[768px]:[&>svg]:max-h-[300px]

          max-[380px]:min-h-[180px]
          max-[380px]:p-5
        "
      >
        <ContactSvg />
      </div>
    </div>
  );
};

export default Contact;