
import { useInView, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

const Counter = ({ from, to, text }) => {
  const [count, setCount] = useState(from);

  const ref = useRef(null);

  const isInView = useInView(ref);

  useEffect(() => {
    const animation = animate(from, to, {
      duration: 4,
      ease: "easeOut",
      onUpdate: (prev) => {
        setCount(Math.floor(prev));
      },
    });

    return () => animation.cancel();
  }, [isInView, from, to]);

  return (
    <div
      ref={ref}
      className="counter flex flex-col gap-2"
    >
      <h1
        className="
          text-[48px]
          text-[#799bb6]

          min-[2000px]:text-[clamp(60px,3vw,76px)]
        "
      >
        {count}+
      </h1>

      <p
        className="
          w-[120px]
          text-[13px]

          min-[2000px]:w-auto
          min-[2000px]:max-w-[180px]
          min-[2000px]:text-base
        "
      >
        {text}
      </p>
    </div>
  );
};

export default Counter;