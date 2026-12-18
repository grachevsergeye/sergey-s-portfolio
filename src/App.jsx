import { useEffect, useRef } from "react";
import { useScroll, useTransform } from "motion/react";

import MainLayout from "./layout/MainLayout";

import Hero from "./components/hero/Hero";
import Contact from "./components/contact/Contact";
import Services from "./components/services/Services";
import Portfolio from "./components/portfolio/Portfolio";
import FAQ from "./components/faq/FAQ";
import Footer from "./components/footer/Footer";

const App = () => {
  const footerStageRef = useRef(null);

  const { scrollYProgress: footerProgress } = useScroll({
    target: footerStageRef,
    offset: ["start start", "end end"],
  });

  // Main typography moves at a different rate from the page.
  const footerWordY = useTransform(footerProgress, [0, 1], ["15%", "-15%"]);

  // Background glow moves more subtly.
  const footerGlowY = useTransform(footerProgress, [0, 1], ["8%", "-8%"]);

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <MainLayout>
      <div className="site-container">
        <section id="home">
          <Hero />
        </section>

        <section id="services">
          <Services />
        </section>

        <Portfolio />

        <section id="faq" className="faq-section">
          <FAQ />
        </section>

        {/* CONTACT + FOOTER REVEAL */}
        <div ref={footerStageRef} className="contact-footer-stage">
          <section id="contact" className="contact-footer-panel">
            <Contact />
          </section>

          <Footer wordY={footerWordY} glowY={footerGlowY} />

          {/* Extra scroll distance for the footer reveal */}
          <div className="contact-footer-tail" aria-hidden="true" />
        </div>
      </div>
    </MainLayout>
  );
};

export default App;
