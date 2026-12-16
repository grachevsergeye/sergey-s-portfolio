import "./contact.css";
import emailjs from "@emailjs/browser";
import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";
import ContactSvg from "./ContactSvg";
import { useTranslation } from "react-i18next";
import "../lang/i18n";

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
  const ref = useRef();
  const form = useRef();

  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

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

  const isInView = useInView(ref, {
    margin: "-100px",
    once: true,
  });

  const { t } = useTranslation();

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

  return (
    <div className="contact" ref={ref}>
      <div className="cSection">
        <motion.form
          ref={form}
          onSubmit={sendEmail}
          variants={formVariants}
          initial="initial"
          animate={isInView ? "animate" : "initial"}
        >
          <motion.h1 variants={itemVariant} className="cTitle">
            {t("keep")}
          </motion.h1>

          <motion.div variants={itemVariant} className="formItem">
            <label>{t("name")}</label>
            <input
              type="text"
              name="from_name"
              placeholder="Jason Jay"
              required
            />
          </motion.div>

          <motion.div variants={itemVariant} className="formItem">
            <label>Email</label>
            <input
              type="email"
              name="reply_to"
              placeholder="example@gmail.com"
              required
            />
          </motion.div>

          <motion.div variants={itemVariant} className="formItem">
            <label>{t("mess")}</label>
            <textarea
              rows={10}
              name="message"
              placeholder={t("write")}
              required
            />
          </motion.div>

          <input type="hidden" name="to_name" value="Sergey" />

          <motion.button
            variants={itemVariant}
            className="formButton"
            type="submit"
            disabled={sending}
          >
            {sending ? "Sending..." : t("s")}
          </motion.button>

          {success && (
            <span className="formSuccess">Your message has been sent!</span>
          )}

          {error && <span className="formError">{error}</span>}
        </motion.form>
        <motion.div className="homeButton">
          <a href="#home" className="homeLink">
            ⬆{t("home")}⬆
          </a>
        </motion.div>
      </div>
      <div className="cSection">
        <ContactSvg />
      </div>
    </div>
  );
};

export default Contact;
