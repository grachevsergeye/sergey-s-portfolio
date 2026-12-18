import { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

const getWheelMultiplier = () => {
  if (typeof window === "undefined") return 1;

  const width = window.innerWidth;

  if (width >= 3000) return 1.5;
  if (width >= 1921) return 1.8;

  return 1;
};

export default function SmoothScroll({ children }) {
  const [wheelMultiplier, setWheelMultiplier] = useState(
    () => getWheelMultiplier(),
  );

  useEffect(() => {
    const updateMultiplier = () => {
      const nextMultiplier = getWheelMultiplier();

      setWheelMultiplier((current) =>
        current === nextMultiplier ? current : nextMultiplier,
      );
    };

    window.addEventListener("resize", updateMultiplier);

    updateMultiplier();

    return () => {
      window.removeEventListener("resize", updateMultiplier);
    };
  }, []);

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier,
        anchors: true,
        allowNestedScroll: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}