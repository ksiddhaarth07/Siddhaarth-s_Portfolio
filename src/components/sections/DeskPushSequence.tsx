"use client";

import React, { useEffect, useState } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

const NAME_LETTERS = "SIDDHAARTH K".split("");

interface LetterItemProps {
  char: string;
  index: number;
  scrollProgress: MotionValue<number>;
}

function RevealLetter({ char, index, scrollProgress }: LetterItemProps) {
  // Each letter reveals ONE BY ONE right behind the desk as you push it from left -> right (0.20 -> 0.64)
  const start = 0.21 + index * 0.031;
  const end = start + 0.055;

  const opacity = useTransform(scrollProgress, [start, end, 0.78, 0.85], [0, 1, 1, 0]);
  const y = useTransform(scrollProgress, [start, end], [46, 0]);
  const scale = useTransform(scrollProgress, [start, end], [0.8, 1]);

  if (char === " ") {
    return <span className="inline-block w-[0.28em]" aria-hidden="true" />;
  }

  return (
    <motion.span
      style={{ opacity, y, scale }}
      className="inline-block will-change-transform"
    >
      {char}
    </motion.span>
  );
}

interface DeskPushSequenceProps {
  scrollProgress: MotionValue<number>;
  atmosphericFilter: string;
}

export function DeskPushSequence({
  scrollProgress,
  atmosphericFilter,
}: DeskPushSequenceProps) {
  const [strideFrame, setStrideFrame] = useState(0);
  const [stepCount, setStepCount] = useState(0);

  // Sync footsteps & stride cadence directly to scroll progress
  useEffect(() => {
    let lastStep = -1;
    return scrollProgress.on("change", (v) => {
      if (v >= 0.14 && v <= 0.68) {
        const stepIdx = Math.floor((v - 0.14) * 42);
        if (stepIdx !== lastStep) {
          lastStep = stepIdx;
          setStrideFrame(stepIdx % 2);
          setStepCount(stepIdx);
        }
      }
    });
  }, [scrollProgress]);

  // Whole character + studio oak/RGB desk glides left -> right across the open sky (0.14 -> 0.66)
  const groupOpacity = useTransform(
    scrollProgress,
    [0.14, 0.2, 0.61, 0.67],
    [0, 1, 1, 0]
  );
  const groupX = useTransform(scrollProgress, [0.14, 0.67], ["-64vw", "76vw"]);

  // Subtle rhythmic footstep vertical heave & forward push effort tied to scroll wave
  const pushBobY = useTransform(scrollProgress, (v) => {
    if (v < 0.14 || v > 0.67) return 0;
    return -Math.abs(Math.sin((v - 0.14) * Math.PI * 18)) * 12;
  });

  const pushLean = useTransform(scrollProgress, (v) => {
    if (v < 0.14 || v > 0.67) return 0;
    return Math.sin((v - 0.14) * Math.PI * 18) * 1.8;
  });

  const subtitleOpacity = useTransform(
    scrollProgress,
    [0.56, 0.64, 0.78, 0.85],
    [0, 1, 1, 0]
  );
  const subtitleY = useTransform(scrollProgress, [0.56, 0.64], [16, 0]);

  return (
    <>
      {/* 1. LETTER-BY-LETTER MONUMENTAL "SIDDHAARTH K" REVEALED IN YOUR WAKE */}
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
        <div
          aria-label="SIDDHAARTH K"
          className="whitespace-nowrap font-display text-[clamp(1.85rem,8.4vw,10rem)] font-bold leading-[0.95] tracking-[-0.04em] uppercase sm:text-[clamp(3.2rem,10.5vw,10rem)]"
        >
          {NAME_LETTERS.map((char, idx) => (
            <RevealLetter
              key={`${char}-${idx}`}
              char={char}
              index={idx}
              scrollProgress={scrollProgress}
            />
          ))}
        </div>

        <motion.div
          style={{ opacity: subtitleOpacity, y: subtitleY }}
          className="mt-5 max-w-[54ch] font-display text-sm font-medium tracking-[-0.01em] opacity-85 sm:text-lg"
        >
          Somewhere between human curiosity and machine intelligence, that&apos;s
          where I build.
        </motion.div>
      </div>

      {/* 2. DYNAMIC FOOTSTEPS DESK PUSH (Sweeps left -> right revealing each letter behind it) */}
      <motion.div
        style={{ opacity: groupOpacity, x: groupX }}
        className="pointer-events-none absolute inset-0 z-25 flex items-center justify-center will-change-transform"
      >
        <div className="relative flex items-end">
          {/* Animated Pushing Siddhaarth with Rhythmic Footstep Bounce & Cloud Puffs */}
          <motion.div
            style={{ y: pushBobY, rotate: pushLean }}
            className="relative z-30 -mr-10 w-[190px] sm:-mr-14 sm:w-[255px] will-change-transform"
          >
            {/* Alternating studio pushing-stride poses (zero detached limbs!) */}
            <div className="relative w-full">
              <img
                src="/assets/push-stride-1.png"
                alt="Siddhaarth pushing oak workstation stride 1"
                draggable={false}
                className={`h-auto w-full object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.30)] transition-opacity duration-75 ${
                  strideFrame === 0 ? "opacity-100" : "opacity-0"
                }`}
                style={{ filter: atmosphericFilter }}
              />
              <img
                src="/assets/push-stride-2.png"
                alt="Siddhaarth pushing oak workstation stride 2"
                draggable={false}
                className={`absolute inset-0 h-auto w-full object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.30)] transition-opacity duration-75 ${
                  strideFrame === 1 ? "opacity-100" : "opacity-0"
                }`}
                style={{ filter: atmosphericFilter }}
              />
            </div>

            {/* Crisp animated cloud footstep puffs kicking up behind sneakers on every step */}
            <motion.div
              key={stepCount}
              initial={{ opacity: 0.75, scale: 0.5, x: 16, y: 0 }}
              animate={{ opacity: 0, scale: 1.7, x: -34, y: -12 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="pointer-events-none absolute bottom-1 left-2 h-8 w-14 rounded-full bg-white/75 blur-md"
            />
            <motion.div
              key={`trail-${stepCount}`}
              initial={{ opacity: 0.55, scale: 0.4, x: 46, y: 2 }}
              animate={{ opacity: 0, scale: 1.5, x: -12, y: -8 }}
              transition={{ duration: 0.42, ease: "easeOut" }}
              className="pointer-events-none absolute bottom-0 left-12 h-6 w-12 rounded-full bg-white/65 blur-md"
            />
          </motion.div>

          {/* Photorealistic Studio 3D Oak & RGB Dev Workstation */}
          <motion.div
            style={{ y: pushBobY }}
            className="relative z-20 w-[320px] sm:w-[460px] will-change-transform"
          >
            <img
              src="/assets/desk-studio.png"
              alt="Floating oak and RGB developer workstation"
              draggable={false}
              className="h-auto w-full object-contain drop-shadow-[0_28px_40px_rgba(0,0,0,0.34)]"
              style={{ filter: atmosphericFilter }}
            />
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
