"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useExperience } from "@/context/ExperienceContext";
import { Mood, PROFILE } from "@/data/profile";
import { MoodSwitcher } from "@/components/ui/MoodSwitcher";
import { SkyAtmosphereCanvas } from "@/components/ui/SkyAtmosphereCanvas";
import { AnimatedAvatarCanvas } from "@/components/ui/AnimatedAvatarCanvas";
import { DeskPushSequence } from "@/components/sections/DeskPushSequence";
import { AnimatedTerminalBox } from "@/components/ui/AnimatedTerminalBox";
import { soundEngine } from "@/lib/sound";

const LiquidSkyCanvas = dynamic(
  () =>
    import("@/components/three/LiquidSkyCanvas").then((m) => m.LiquidSkyCanvas),
  { ssr: false }
);

const HERO_QUIPS = [
  ["That's me, asking", "AI to fix the bugs AI created."],
  ["That's me,", "probably building something unusual."],
  ["That's me,", "giving algorithms a personality."],
];

const MOOD_CYCLE: Mood[] = ["day", "dusk", "aurora"];

type IntroPhase = "waiting" | "approach" | "part" | "fall" | "struggle" | "text" | "typing";

export function SkyStageSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { mood, setMood, setCursor, preloaderDone, scrollProgress, setScrollProgress } =
    useExperience();
  const heroSkyActive = scrollProgress < 0.99;

  const [quipIdx, setQuipIdx] = useState(0);
  const [phase, setPhase] = useState<IntroPhase>("waiting");
  const [hopTick, setHopTick] = useState(0);
  const [isHopping, setIsHopping] = useState(false);

  // Tight, zero-dead-space 260vh scroll runway:
  // Hero Dissolve & Hands Retract -> Monumental SIDDHAARTH K -> Diagonal Page-Curl Peel
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.38,
  });

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      setScrollProgress(v);
    });
  }, [scrollYProgress, setScrollProgress]);

  // 1. Hero copy & controls dissolve cleanly (0.00 -> 0.14)
  const heroUiOpacity = useTransform(smoothScroll, [0, 0.12], [1, 0]);
  const heroUiY = useTransform(smoothScroll, [0, 0.12], [0, -48]);

  // 2. Both mossy stone hands retract cleanly off-screen (0.03 -> 0.18)
  const leftHandRetractX = useTransform(smoothScroll, [0.03, 0.18], ["0vw", "-56vw"]);
  const leftHandRetractY = useTransform(smoothScroll, [0.03, 0.18], ["0vh", "22vh"]);
  const rightHandRetractX = useTransform(smoothScroll, [0.03, 0.18], ["0vw", "56vw"]);
  const rightHandRetractY = useTransform(smoothScroll, [0.03, 0.18], ["0vh", "-22vh"]);

  // 3. Branch-free continuous Diagonal Page-Curl Peel (zero vertex jump, zero flicker!)
  const curlClipPath = useTransform(smoothScroll, (v) => {
    const t = Math.min(1, Math.max(0, (v - 0.76) / 0.23));
    if (t <= 0.001) return "polygon(0% 0%, 100% 0%, 100% 100%, 100% 100%, 0% 100%)";
    if (t >= 0.999) return "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%)";
    const k = 200 - t * 200; // 200 -> 0 smoothly
    const topX = Math.max(0, Math.min(100, k));
    const rightY = Math.max(0, Math.min(100, k - 100));
    const bottomX = Math.max(0, Math.min(100, k - 100));
    const leftY = Math.max(0, Math.min(100, k));
    return `polygon(0% 0%, ${topX}% 0%, ${topX}% ${rightY}%, ${bottomX}% ${leftY}%, 0% ${leftY}%)`;
  });

  const curlFoldClip = useTransform(smoothScroll, (v) => {
    const t = Math.min(1, Math.max(0, (v - 0.76) / 0.23));
    if (t <= 0.005 || t >= 0.995) {
      return "polygon(100% 100%, 100% 100%, 100% 100%)";
    }
    const k = 200 - t * 200;
    const p1x = Math.max(0, Math.min(100, k));
    const p1y = Math.max(0, Math.min(100, k - 100));
    const p2x = Math.max(0, Math.min(100, k - 100));
    const p2y = Math.max(0, Math.min(100, k));
    // Continuous fold tip moving smoothly along the diagonal normal with zero jump at k=100
    const mx = (p1x + p2x) * 0.5;
    const my = (p1y + p2y) * 0.5;
    const foldSize = Math.sin(t * Math.PI) * 26;
    const tipX = Math.max(0, mx - foldSize);
    const tipY = Math.max(0, my - foldSize);
    return `polygon(${p1x}% ${p1y}%, ${p2x}% ${p2y}%, ${tipX}% ${tipY}%)`;
  });

  const curlFoldOpacity = useTransform(smoothScroll, [0.76, 0.79, 0.96, 0.99], [0, 1, 1, 0]);

  // GPU-only mouse parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 55, damping: 22, mass: 0.8 });
  const smoothY = useSpring(rawMouseY, { stiffness: 55, damping: 22, mass: 0.8 });

  const skyX = useTransform(smoothX, [-1, 1], [12, -12]);
  const skyY = useTransform(smoothY, [-1, 1], [9, -9]);
  const leftHandX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const leftHandY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const rightHandX = useTransform(smoothX, [-1, 1], [18, -18]);
  const rightHandY = useTransform(smoothY, [-1, 1], [-12, 12]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawMouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawMouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawMouseX, rawMouseY]);

  // 5-Beat Smooth Opening Choreography:
  // 1. Hands glide together & frame -> 2. Smooth fall into upward palm -> 3. Gentle balance catch -> 4. Text rises behind -> 5. Start typing
  useEffect(() => {
    if (!preloaderDone) return;
    setPhase("approach");
    const tPart = setTimeout(() => setPhase("part"), 820);
    const tFall = setTimeout(() => setPhase("fall"), 1260);
    const tStruggle = setTimeout(() => setPhase("struggle"), 1820);
    const tText = setTimeout(() => setPhase("text"), 1920);
    const tTyping = setTimeout(() => setPhase("typing"), 2550);

    return () => {
      clearTimeout(tPart);
      clearTimeout(tFall);
      clearTimeout(tStruggle);
      clearTimeout(tText);
      clearTimeout(tTyping);
    };
  }, [preloaderDone]);

  // 7-second automatic Day -> Sunset -> Night cycle
  useEffect(() => {
    if (phase !== "typing") return;
    const timer = setTimeout(() => {
      const nextIdx = (MOOD_CYCLE.indexOf(mood) + 1) % MOOD_CYCLE.length;
      setMood(MOOD_CYCLE[nextIdx]);
    }, 7000);
    return () => clearTimeout(timer);
  }, [mood, phase, setMood]);

  // 3-second automatic dynamic quip cycle
  useEffect(() => {
    if (phase !== "text" && phase !== "typing") return;
    const timer = setTimeout(() => {
      setQuipIdx((prev) => (prev + 1) % HERO_QUIPS.length);
    }, 3000);
    return () => clearTimeout(timer);
  }, [quipIdx, phase]);

  const handleCycleQuip = () => {
    soundEngine.playChime();
    setQuipIdx((prev) => (prev + 1) % HERO_QUIPS.length);
    setHopTick((n) => n + 1);
    setIsHopping(true);
    setTimeout(() => setIsHopping(false), 380);
  };

  const isLightText = mood !== "day";
  const hasLanded = phase === "text" || phase === "typing";
  const isTyping = phase === "typing";

  const atmosphericFilter =
    mood === "dusk"
      ? "sepia(0.24) saturate(1.18) brightness(0.92) hue-rotate(-14deg)"
      : mood === "aurora"
      ? "brightness(0.72) contrast(1.12) saturate(0.88) drop-shadow(0 0 28px rgba(44,245,164,0.22))"
      : "brightness(1) contrast(1.02)";

  const leftHandTarget =
    phase === "waiting"
      ? { x: "-38vw", y: "18vh", rotate: -6, opacity: 0 }
      : phase === "approach"
      ? { x: "11vw", y: "-7vh", rotate: 2, opacity: 1 }
      : { x: "0vw", y: "0vh", rotate: 0, opacity: 1 };

  const rightHandTarget =
    phase === "waiting"
      ? { x: "38vw", y: "-18vh", rotate: 6, opacity: 0 }
      : phase === "approach"
      ? { x: "-11vw", y: "7vh", rotate: -2, opacity: 1 }
      : { x: "0vw", y: "0vh", rotate: 0, opacity: 1 };

  return (
    <div ref={containerRef} className="relative h-[340vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* UNDERLYING REVEALED LAYER: Transparent over the live Global Timed Sky Backdrop */}
        <div
          className={`absolute inset-0 z-0 flex items-center justify-center px-6 transition-colors duration-1000 ${
            isLightText ? "text-white" : "text-[#0E1117]"
          }`}
        >
          <div className="mx-auto w-full max-w-4xl text-center">
            <h2 className="font-display text-[clamp(2.6rem,6.5vw,5.6rem)] font-medium leading-[1.0] tracking-[-0.035em]">
              Creative Engineer.
            </h2>
            <AnimatedTerminalBox isLightText={isLightText} />
          </div>
        </div>

        {/* PEELING SKY STAGE */}
        <motion.section
          id="hero"
          style={{ clipPath: curlClipPath }}
          className={`relative z-10 h-screen w-full overflow-hidden select-none transition-colors duration-1000 ${
            isLightText ? "text-white" : "text-[#0E1117]"
          }`}
        >
          {/* LAYER 0: WebGL Liquid-Ripple Cursor Displacement Sky */}
          <motion.div
            style={{ x: skyX, y: skyY, scale: 1.04 }}
            className="pointer-events-none absolute inset-0 will-change-transform"
          >
            <LiquidSkyCanvas mood={mood} active={heroSkyActive} />
          </motion.div>

          {/* LAYER 0.5: Fast Dynamic Clouds + Night Stars & Comets */}
          <SkyAtmosphereCanvas mood={mood} active={heroSkyActive} />

          {/* LAYER 1: Hero Headline (Dissolves cleanly on scroll) */}
          <motion.div
            style={{ opacity: heroUiOpacity, y: heroUiY }}
            className="pointer-events-none relative z-[15] mx-auto flex flex-col items-center px-5 pt-[11vh] text-center sm:px-6 sm:pt-[8vh]"
          >
            <motion.h1
              initial={{ opacity: 0, y: 34 }}
              animate={hasLanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.15rem,9vw,6.4rem)] font-normal leading-[1.03] tracking-[-0.035em] sm:text-[clamp(2.9rem,6.9vw,6.4rem)] sm:leading-[1.02]"
            >
              <span className="block">Code That Speaks.</span>
              <span className="block">AI That Never Sleeps.</span>
            </motion.h1>
          </motion.div>

          {/* LAYER 2: Bottom-Left Mossy Hand + Stylized 3D Siddhaarth */}
          <motion.div
            style={{ x: leftHandRetractX, y: leftHandRetractY }}
            className="pointer-events-none absolute bottom-[8%] left-[-6%] z-20 w-[82vw] min-w-[280px] max-w-[780px] will-change-transform sm:bottom-[-4%] sm:left-[-2%] sm:min-w-[360px] sm:w-[min(54vw,88vh)]"
          >
            <motion.div
              initial={{ x: "-38vw", y: "18vh", rotate: -6, opacity: 0 }}
              animate={leftHandTarget}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="will-change-transform"
            >
              <motion.div
                style={{ x: leftHandX, y: leftHandY }}
                animate={
                  phase === "struggle"
                    ? { y: [0, 10, -2, 0], rotate: [0, -1.2, 0.3, 0] }
                    : { y: 0, rotate: 0 }
                }
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative will-change-transform"
              >
                {/* Smooth Fluid Sky Fall -> Soft Cushion Catch & Gentle Balance Recovery -> Calm Seated */}
                <motion.div
                  initial={{ opacity: 0, y: -460, x: 0, rotate: -6, scaleX: 0.95, scaleY: 1.06 }}
                  animate={
                    phase === "fall"
                      ? {
                          opacity: 1,
                          y: 8,
                          x: 0,
                          rotate: -3,
                          scaleX: 1.04,
                          scaleY: 0.96,
                        }
                      : phase === "struggle"
                      ? {
                          opacity: 1,
                          y: [8, -10, 4, 0],
                          x: [0, -10, 7, 0],
                          rotate: [-3, -9, 6, 0],
                          scaleX: [1.04, 0.98, 1.01, 1],
                          scaleY: [0.96, 1.02, 0.99, 1],
                        }
                      : hasLanded
                      ? { opacity: 1, y: 0, x: 0, rotate: 0, scaleX: 1, scaleY: 1 }
                      : { opacity: 0, y: -460, x: 0, rotate: -6, scaleX: 0.95, scaleY: 1.06 }
                  }
                  transition={
                    phase === "fall"
                      ? { duration: 0.78, ease: [0.22, 0.61, 0.36, 1] }
                      : phase === "struggle"
                      ? { duration: 0.92, ease: [0.22, 1, 0.36, 1] }
                      : { type: "spring", stiffness: 120, damping: 20 }
                  }
                  onClick={handleCycleQuip}
                  onMouseEnter={() => {
                    soundEngine.playHover();
                    setCursor(true);
                  }}
                  onMouseLeave={() => setCursor(false)}
                  style={{ transformOrigin: "bottom center" }}
                  className="pointer-events-auto absolute bottom-[24%] left-[43%] z-30 w-[37%] cursor-pointer will-change-transform"
                >
                  <motion.div
                    key={hopTick}
                    initial={hopTick > 0 ? { y: 0, rotate: 0 } : false}
                    animate={
                      hopTick > 0
                        ? { y: [0, -28, 4, 0], rotate: [0, -6, 4, 0] }
                        : {}
                    }
                    transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "bottom center" }}
                  >
                    <AnimatedAvatarCanvas
                      mood={mood}
                      stage={
                        isHopping || phase === "fall"
                          ? "fall"
                          : phase === "struggle"
                          ? "struggle"
                          : "seated"
                      }
                      isTyping={isTyping}
                      atmosphericFilter={atmosphericFilter}
                    />
                  </motion.div>
                </motion.div>

                <img
                  src="/assets/hand-left-upward.png"
                  alt="Weathered upward-facing mossy stone hand catching Siddhaarth from bottom left"
                  draggable={false}
                  className="relative z-20 h-auto w-full object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.32)] transition-[filter] duration-1000"
                  style={{ filter: atmosphericFilter }}
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* LAYER 3: Top-Right Mossy Hand (Matched to Left Hand's bold scale, reaching closer) */}
          <motion.div
            style={{ x: rightHandRetractX, y: rightHandRetractY }}
            className="pointer-events-none absolute right-[-6%] top-[31%] z-20 w-[64vw] min-w-[230px] max-w-[760px] will-change-transform sm:right-[-2%] sm:top-[24%] sm:min-w-[320px] sm:w-[min(52vw,84vh)]"
          >
            <motion.div
              initial={{ x: "38vw", y: "-18vh", rotate: 6, opacity: 0 }}
              animate={rightHandTarget}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="will-change-transform"
            >
              <motion.div
                style={{ x: rightHandX, y: rightHandY }}
                className="will-change-transform"
              >
                <img
                  src="/assets/hand-right.png"
                  alt="Weathered mossy stone hand reaching down from top right"
                  draggable={false}
                  className="h-auto w-full object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.30)] transition-[filter] duration-1000"
                  style={{ filter: atmosphericFilter }}
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* LAYER 4, 5, 6: Hero Bottom Controls */}
          <motion.div
            style={{ opacity: heroUiOpacity, y: heroUiY }}
            className="pointer-events-none absolute inset-0 z-30"
          >
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={hasLanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ delay: 0.2, duration: 0.55 }}
              onClick={handleCycleQuip}
              onMouseEnter={() => {
                soundEngine.playHover();
                setCursor(true);
              }}
              onMouseLeave={() => setCursor(false)}
              className={`pointer-events-auto absolute bottom-[31%] left-[33%] hidden items-start gap-3 text-left transition-opacity hover:opacity-75 md:flex lg:left-[35%] ${
                mood === "dusk" ? "drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]" : ""
              }`}
            >
              <svg
                width="52"
                height="36"
                viewBox="0 0 46 32"
                fill="none"
                aria-hidden="true"
                className="-mt-2 shrink-0 opacity-85"
              >
                <path
                  d="M43 26C26 27 14 19 6 4"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                />
                <path
                  d="M3.5 11.5L5.5 3.5L13.5 6.8"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <AnimatePresence mode="wait">
                <motion.span
                  key={quipIdx}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="text-[14.5px] font-medium leading-[1.35] tracking-[-0.01em]"
                >
                  <span className="block">{HERO_QUIPS[quipIdx][0]}</span>
                  <span className="block">{HERO_QUIPS[quipIdx][1]}</span>
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={hasLanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ delay: 0.25, duration: 0.55 }}
              className="pointer-events-auto absolute bottom-6 left-1/2 -translate-x-1/2 sm:bottom-7"
            >
              <MoodSwitcher />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={hasLanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ delay: 0.3, duration: 0.55 }}
              className={`absolute bottom-6 right-6 hidden max-w-[44ch] text-right sm:bottom-8 sm:right-10 md:block ${
                mood === "dusk" ? "drop-shadow-[0_1px_8px_rgba(0,0,0,0.42)]" : ""
              }`}
            >
              <p className="text-[13px] font-medium leading-[1.48] tracking-[-0.01em] opacity-90 sm:text-[13.5px]">
                {PROFILE.hero.bio}
              </p>
            </motion.div>
          </motion.div>

          {/* SECTION 2: Dynamic Footsteps Desk Push + Letter-by-Letter SIDDHAARTH K Reveal */}
          <DeskPushSequence
            scrollProgress={smoothScroll}
            atmosphericFilter={atmosphericFilter}
          />
        </motion.section>

        {/* DIAGONAL PAPER-CURL FOLD TRIANGLE */}
        <motion.div
          aria-hidden="true"
          style={{
            clipPath: curlFoldClip,
            opacity: curlFoldOpacity,
          }}
          className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-tl from-[#D9D6CE] via-[#F5F4F0] to-[#FFFFFF] shadow-[-18px_-18px_42px_rgba(0,0,0,0.28)]"
        />
      </div>
    </div>
  );
}
