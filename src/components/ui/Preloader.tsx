"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useExperience } from "@/context/ExperienceContext";

/**
 * Minimal Editorial Cinema-Curtain Preloader:
 * Crisp geometric SK monogram + hairline progress counter (000 -> 100)
 * that smoothly lifts upward like a studio curtain to unveil the live sky.
 */
export function Preloader() {
  const { preloaderDone, setPreloaderDone } = useExperience();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (preloaderDone) return;
    let frame = 0;
    const totalFrames = 24;
    const interval = setInterval(() => {
      frame += 1;
      const eased = Math.min(
        100,
        Math.round((1 - Math.pow(1 - frame / totalFrames, 2.4)) * 100)
      );
      setCount(eased);
      if (frame >= totalFrames) {
        clearInterval(interval);
        setTimeout(() => setPreloaderDone(true), 160);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [preloaderDone, setPreloaderDone]);

  return (
    <AnimatePresence>
      {!preloaderDone && (
        <motion.div
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0E14] text-white will-change-transform"
          aria-live="polite"
        >
          {/* Subtle top luminous hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          <motion.div
            exit={{ opacity: 0, y: -18, transition: { duration: 0.28 } }}
            className="flex flex-col items-center gap-6 px-6 text-center"
          >
            {/* Bold Geometric SK Monogram */}
            <svg
              width="44"
              height="44"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="text-white"
            >
              <path
                d="M4 10.5C4 6.8 6.9 4.5 11.4 4.5H15.5V9.2H11.5C9.8 9.2 9 9.8 9 10.9C9 12 10 12.6 12.1 13.3L13.5 13.8C17.2 15 19 17 19 20.5C19 24.5 15.8 27.5 11 27.5H4.5V22.8H10.8C12.7 22.8 13.7 22 13.7 20.7C13.7 19.5 12.7 18.8 10.5 18.1L9.1 17.6C5.6 16.4 4 14.3 4 10.5Z"
                fill="currentColor"
              />
              <path
                d="M21 4.5H25.8V13.8L29.8 4.5H31.5L26.5 15.6L31.5 27.5H26.2L23 19.2L21 21.8V27.5H21V4.5Z"
                fill="currentColor"
              />
            </svg>

            {/* Hairline Progress Bar + Crisp Counter */}
            <div className="flex w-48 flex-col gap-2.5">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full bg-gradient-to-r from-[#2CF5A4] via-white to-[#FACC15] transition-[width] duration-75"
                  style={{ width: `${count}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-white/55 uppercase">
                <span>SIDDHAARTH K</span>
                <span className="tabular-nums text-white/90">
                  {String(count).padStart(3, "0")}%
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
