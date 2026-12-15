import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useOutlet } from "react-router-dom";
import Footer from "./footer/Footer";
import { useLenis } from "lenis/react";

const pageVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
};

const getPageKey = (pathname) =>
  pathname.replace(/^\/(en|ru)(?=\/|$)/, "") || "/";

export default function AnimatedRoutes() {
  const location = useLocation();
  const outlet = useOutlet();
  const lenis = useLenis();

  const pageKey = getPageKey(location.pathname);
  const previousPageKey = useRef(pageKey);
  const pendingPageChange = useRef(false);

  if (previousPageKey.current !== pageKey) {
    previousPageKey.current = pageKey;
    pendingPageChange.current = true;
  }

  const handleExitComplete = () => {
    if (!pendingPageChange.current) return;

    pendingPageChange.current = false;

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }
  };

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      onExitComplete={handleExitComplete}
    >
      <motion.div
        key={pageKey}
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        transition={{
          duration: 0.2,
          ease: "easeOut",
        }}
        className="flex min-h-screen flex-col"
      >
        <main className="relative flex-1 overflow-hidden">{outlet}</main>

        <Footer />
      </motion.div>
    </AnimatePresence>
  );
}
