"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronsDown } from "lucide-react";

const TERMINAL_LINES = [
  "curiosity.exe --run",
  "turning ideas into reality...",
  "status: creating something interesting_",
  "think(); build(); repeat();",
  "future.loading...",
] as const;

export function AnimatedTerminalBox({
  isLightText = false,
}: {
  isLightText?: boolean;
}) {
  const [lineIdx, setLineIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("typing");

  useEffect(() => {
    const fullText = TERMINAL_LINES[lineIdx];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (charCount < fullText.length) {
        timeoutId = setTimeout(() => setCharCount((c) => c + 1), 46);
      } else {
        timeoutId = setTimeout(() => setPhase("holding"), 1450);
      }
    } else if (phase === "holding") {
      timeoutId = setTimeout(() => setPhase("deleting"), 250);
    } else {
      if (charCount > 0) {
        timeoutId = setTimeout(() => setCharCount((c) => c - 1), 24);
      } else {
        setLineIdx((idx) => (idx + 1) % TERMINAL_LINES.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeoutId);
  }, [charCount, lineIdx, phase]);

  const currentText = TERMINAL_LINES[lineIdx].slice(0, charCount);

  return (
    <div className="mt-10 flex flex-col items-center">
      {/* Sleek Obsidian Terminal Window with Warm Golden Glow */}
      <div className="relative w-full max-w-[540px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-[24px] opacity-85"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(251, 191, 36, 0.34) 0%, rgba(245, 158, 11, 0.14) 55%, transparent 78%)",
          }}
        />

        <div className="relative overflow-hidden rounded-2xl border border-amber-300/25 bg-[#121316] px-5 py-4 text-left shadow-[0_18px_48px_rgba(14,17,23,0.22),0_0_32px_rgba(245,158,11,0.28)] sm:px-6 sm:py-5">
          {/* macOS Window Chrome */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
            </div>
            <span className="font-mono text-[11px] tracking-wide text-white/45">
              ~/siddhaarth
            </span>
          </div>

          {/* Live Typing Command Line */}
          <div className="mt-4 flex min-h-[28px] items-center font-mono text-[13px] tracking-wide text-white/95 sm:text-[15px]">
            <span className="mr-2.5 select-none font-bold text-[#FACC15]">
              &gt;
            </span>
            <span className="whitespace-pre-wrap break-all">{currentText}</span>
            <motion.span
              aria-hidden="true"
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                times: [0, 0.49, 0.5, 1],
              }}
              className="ml-1 inline-block h-[1.15em] w-[9px] shrink-0 rounded-[1px] bg-[#FACC15] align-middle will-change-[opacity]"
            />
          </div>
        </div>
      </div>

      {/* Hairline-Flanked Scroll Prompt */}
      <div className="mt-10 flex w-full max-w-[440px] items-center justify-center gap-4">
        <span
          className={`h-px flex-1 transition-colors duration-1000 ${
            isLightText ? "bg-white/25" : "bg-[#0E1117]/20"
          }`}
        />
        <span
          className={`font-mono text-[11px] font-medium tracking-[0.24em] uppercase transition-colors duration-1000 sm:text-xs ${
            isLightText ? "text-white/90" : "text-[#0E1117]/85"
          }`}
        >
          CURIOUS? SCROLL DOWN.
        </span>
        <span
          className={`h-px flex-1 transition-colors duration-1000 ${
            isLightText ? "bg-white/25" : "bg-[#0E1117]/20"
          }`}
        />
      </div>

      {/* Gentle Golden Double-Chevron */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className={`mt-3.5 flex h-9 w-9 items-center justify-center rounded-full will-change-transform ${
          isLightText
            ? "bg-amber-400/20 text-[#FDE047]"
            : "bg-amber-400/18 text-[#B45309]"
        }`}
      >
        <ChevronsDown className="h-4 w-4" />
      </motion.div>
    </div>
  );
}
