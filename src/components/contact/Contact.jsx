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
    () => window.matchMedia("(max-width: 768px)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");

    const update = () => setIsMobile(media.matches);

    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  const itemVariant = isMobile ? mobileListVariant : listVariant;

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
        },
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
  bg-[#100d15] text-[#f4f0fa]

  gap-[clamp(24px,4vw,64px)]

  min-[769px]:px-[clamp(24px,4vw,72px)]
  min-[769px]:overflow-clip

  max-[1024px]:gap-5
  max-[1024px]:px-6

  max-[768px]:h-auto
  max-[768px]:min-h-svh
  max-[768px]:flex-col
  max-[768px]:gap-8
  max-[768px]:px-4
  max-[768px]:py-[45px]
"
    >
      {/* =====================================
          FORM SECTION
      ===================================== */}

      <div
        className="
    cSection
    flex min-w-0 flex-1
    flex-col items-center justify-center

    p-5

    max-[1024px]:p-2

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
  flex w-full max-w-[510px]
  flex-col gap-[14px]

  rounded-[26px]
  border border-white/10
  bg-[#17131b]

  shadow-[0_20px_70px_rgba(0,0,0,0.25)]

  m-0
  p-[clamp(20px,2vw,32px)]

  min-[769px]:max-h-[88svh]
  min-[769px]:overflow-y-auto

  max-[1024px]:gap-3
  max-[1024px]:p-5

  max-[768px]:w-full
  max-[768px]:max-w-none
  max-[768px]:gap-4
  max-[768px]:rounded-3xl
  max-[768px]:max-h-none
  max-[768px]:p-[clamp(20px,5vw,28px)]
"
        >
          {/* Heading */}
          <motion.h1
            variants={itemVariant}
            className="
  cTitle font-bold
  text-[clamp(28px,3vw,42px)]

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
            <label htmlFor="contact-name" className="text-[13px]">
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

  rounded-[8px]
  border border-white/15

  bg-[#0d0a11]
  p-3

  font-[inherit]
  text-sm text-[#f4f0fa]

  placeholder:text-white/35

  outline-none
  transition-colors duration-200

  focus:border-[#a17be5]/70
  focus:ring-2
  focus:ring-[#a17be5]/20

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
            <label htmlFor="contact-email" className="text-[13px]">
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
            <label htmlFor="contact-message" className="text-[13px]">
              {t("mess")}
            </label>

            <textarea
              id="contact-message"
              rows={6}
              name="message"
              placeholder={t("write")}
              required
              className="
    contact-field
    min-h-[110px] max-h-[270px]
    w-full resize-y

    rounded-[8px]
    border border-white/15
    bg-[#0d0a11]

    p-3
    font-[inherit]
    text-sm text-[#f4f0fa]
    placeholder:text-white/35

    outline-none
    transition-colors duration-200

    focus:border-[#a17be5]/70
    focus:ring-2
    focus:ring-[#a17be5]/20

    max-[768px]:min-h-[140px]
    max-[768px]:p-[13px]
    max-[768px]:text-base
  "
            />
          </motion.div>

          {/* Hidden recipient field for EmailJS */}
          <input type="hidden" name="to_name" value="Sergey" />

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
              bg-[#795dbb]

              px-5 py-[14px]

              font-[inherit]
              font-medium text-white

              cursor-pointer
              transition-colors duration-200

              hover:bg-[#8e6bd0]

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
            <span role="alert" className="text-sm text-[#ff8585]">
              {error}
            </span>
          )}
        </motion.form>
      </div>

      {/* =====================================
    CENTERED ILLUSTRATION SECTION
===================================== */}

      <div
        className="
    flex min-w-0 flex-1
    items-center justify-center

    max-[768px]:w-full
    max-[768px]:flex-none
    max-[768px]:py-2
  "
      >
        {/* Actual illustration card */}
        <div
          className="
          contact-illustration-card
      relative flex
      aspect-square
      w-full max-w-[580px]
      max-h-[min(68svh,540px)]

      items-center justify-center
      overflow-hidden

      rounded-[45%_0]

      border border-white/10
      bg-[#211a2b]

      shadow-[0_20px_70px_rgba(0,0,0,0.3)]

      p-[clamp(24px,3vw,42px)]

      [&>svg]:h-full
      [&>svg]:w-full
      [&>svg]:max-w-full
      [&>svg]:max-h-full

      max-[1024px]:max-w-[400px]
      max-[1024px]:p-6

      max-[768px]:max-w-[420px]
      max-[768px]:max-h-none
      max-[768px]:aspect-square
      max-[768px]:p-7

      max-[380px]:max-w-[340px]
      max-[380px]:p-5
    "
        >
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="
        pointer-events-none absolute inset-0
        bg-[radial-gradient(ellipse_at_center,rgba(161,123,229,0.17),transparent_70%)]
      "
          />

          <div className="relative z-10 flex h-full w-full items-center justify-center">
            <ContactSvg />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
