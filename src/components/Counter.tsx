"use client";

import {
  useSpring,
  useTransform,
  motion,
  useMotionValueEvent,
} from "framer-motion";
import { useState } from "react";

function modulo(n: number, m: number) {
  // handle negative numbers
  return ((n % m) + m) % m;
}

export default function Counter() {
  const [target, setTarget] = useState(0);
  const count = useSpring(0, {
    stiffness: 150, // Adjusted to feel similar to Svelte's spring
    damping: 18,
  });

  const [currentValue, setCurrentValue] = useState(0);

  useMotionValueEvent(count, "change", (latest) => {
    setCurrentValue(latest);
  });

  const offset = useTransform(count, (value) => modulo(value, 1));
  const transform = useTransform(
    offset,
    (value) => `translate(0, ${100 * value}%)`
  );

  const handleDecrease = () => {
    const newTarget = target - 1;
    setTarget(newTarget);
    count.set(newTarget);
  };

  const handleIncrease = () => {
    const newTarget = target + 1;
    setTarget(newTarget);
    count.set(newTarget);
  };

  return (
    <div className="counter flex border-t border-b border-[rgba(0,0,0,0.1)] my-[1rem]">
      <button
        onClick={handleDecrease}
        aria-label="Decrease the counter by one"
        className="w-[2em] p-0 flex items-center justify-center border-0 bg-transparent text-[2rem] hover:bg-[var(--color-bg-1)]"
      >
        <svg aria-hidden="true" viewBox="0 0 1 1" className="w-[25%] h-[25%]">
          <path
            d="M0,0.5 L1,0.5"
            className="stroke-[#444] stroke-[2px]"
            style={{ vectorEffect: "non-scaling-stroke" }}
          />
        </svg>
      </button>

      <div className="counter-viewport w-[8em] h-[4em] overflow-hidden text-center relative">
        <motion.div
          className="counter-digits absolute w-full h-full"
          style={{ transform: transform }}
        >
          <strong
            className="hidden-digit absolute flex w-full h-full font-normal text-[var(--color-theme-1)] text-[4rem] items-center justify-center top-[-100%] select-none"
            aria-hidden="true"
          >
            {Math.floor(currentValue + 1)}
          </strong>
          <strong className="absolute flex w-full h-full font-normal text-[var(--color-theme-1)] text-[4rem] items-center justify-center">
            {Math.floor(currentValue)}
          </strong>
        </motion.div>
      </div>

      <button
        onClick={handleIncrease}
        aria-label="Increase the counter by one"
        className="w-[2em] p-0 flex items-center justify-center border-0 bg-transparent text-[2rem] hover:bg-[var(--color-bg-1)]"
      >
        <svg aria-hidden="true" viewBox="0 0 1 1" className="w-[25%] h-[25%]">
          <path
            d="M0,0.5 L1,0.5 M0.5,0 L0.5,1"
            className="stroke-[#444] stroke-[2px]"
            style={{ vectorEffect: "non-scaling-stroke" }}
          />
        </svg>
      </button>
    </div>
  );
}
