
import { useEffect, useRef } from "react";

import { ReactLenis } from "lenis/react";
import { frame, cancelFrame } from "motion/react";

import "lenis/dist/lenis.css";

const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null);

  useEffect(() => {
    const update = ({ timestamp }) => {
      lenisRef.current?.lenis?.raf(timestamp);
    };

    // Compatible with Motion 11.18.2
    frame.update(update, true);

    return () => {
      cancelFrame(update);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1,
        anchors: true,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;