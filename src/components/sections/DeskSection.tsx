"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useExperience } from "@/context/ExperienceContext";
import { AnimatedDeskWorkspace } from "@/components/ui/AnimatedDeskWorkspace";
import { soundEngine } from "@/lib/sound";

export function DeskSection() {
  const { setCursor, mood } = useExperience();
  const isLightText = mood !== "day";
  const [activeIdx, setActiveIdx] = useState(0);
  const items = PROFILE.highlights;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [items.length]);

  const prev = () => {
    soundEngine.playClick();
    setActiveIdx((i) => (i - 1 + items.length) % items.length);
  };

  const next = () => {
    soundEngine.playClick();
    setActiveIdx((i) => (i + 1) % items.length);
  };

  const current = items[activeIdx];

  return (
    <section
      id="about-preview"
      className={`relative z-20 border-t transition-colors duration-1000 ${
        isLightText
          ? "border-white/15 text-white"
          : "border-[#0E1117]/12 text-[#0E1117]"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:py-32">
        {/* Left Column: Headline + Animated 3D Developer Workspace */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-5">
          <div>
            <h2 className="font-display text-[clamp(2.6rem,5vw,4.4rem)] font-medium leading-[1.01] tracking-[-0.035em]">
              Build Real.
              <br />
              Test Hard.
              <br />
              Ship Fast.
            </h2>
            <p
              className={`mt-6 max-w-[44ch] text-[15px] leading-relaxed transition-colors duration-1000 ${
                isLightText ? "text-white/80" : "text-[#1E2430]/85"
              }`}
            >
              From self-optimising AWS Bedrock gateways and 5-layer governed AI
              agents to offline bilingual Tamil voice ledgers and privacy-first
              scam intelligence—every repository is built to hold up under real
              constraints.
            </p>
          </div>

          <AnimatedDeskWorkspace />
        </div>

        {/* Right Column: Real GitHub Capabilities + Interactive Shipped Builds Carousel */}
        <div className="flex flex-col justify-between gap-12 lg:col-span-7">
          {/* 4 Engineering Pillars Backed by Real GitHub Repos */}
          <div
            className={`divide-y border-y transition-colors duration-1000 ${
              isLightText
                ? "divide-white/15 border-white/15"
                : "divide-[#0E1117]/15 border-[#0E1117]/15"
            }`}
          >
            {PROFILE.capabilities.map((cap) => (
              <div
                key={cap.title}
                onMouseEnter={() => {
                  soundEngine.playHover();
                  setCursor(true);
                }}
                onMouseLeave={() => setCursor(false)}
                className={`group flex flex-col justify-between gap-1.5 py-5 transition-colors sm:flex-row sm:items-baseline sm:px-3 ${
                  isLightText ? "hover:bg-white/10" : "hover:bg-white/55"
                }`}
              >
                <h3 className="font-display text-xl font-medium tracking-[-0.02em] transition-transform group-hover:translate-x-1 sm:text-2xl">
                  {cap.title}
                </h3>
                <p
                  className={`max-w-[38ch] text-sm sm:text-right ${
                    isLightText ? "text-white/75" : "text-[#1E2430]/80"
                  }`}
                >
                  {cap.subtitle}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Real GitHub Builds Carousel (6 Original Repos) */}
          <div className="rounded-2xl border border-[#0E1117]/12 bg-white/95 p-6 text-[#0E1117] shadow-lg sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-display text-base font-semibold tracking-tight">
                What I&apos;ve shipped on GitHub
              </span>
              <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                <span className="whitespace-nowrap font-mono text-xs text-[#525866]">
                  {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous build"
                  onMouseEnter={() => setCursor(true)}
                  onMouseLeave={() => setCursor(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0E1117]/15 transition hover:bg-[#0E1117] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next build"
                  onMouseEnter={() => setCursor(true)}
                  onMouseLeave={() => setCursor(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0E1117]/15 transition hover:bg-[#0E1117] hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-6 min-h-[155px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#525866]">
                    <span>{current.badge}</span>
                    <span className="font-bold text-[#0E1117]">
                      {current.metric}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                    <h4 className="min-w-0 font-display text-xl font-medium tracking-[-0.02em] break-words sm:text-2xl">
                      {current.title}
                    </h4>
                    {current.isPrivate ? (
                      <span className="inline-flex shrink-0 items-center rounded-full border border-[#0E1117]/15 bg-[#0E1117]/5 px-3 py-1 font-mono text-[11px] font-medium text-[#525866]">
                        Private
                      </span>
                    ) : (
                      <a
                        href={current.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => soundEngine.playClick()}
                        onMouseEnter={() => setCursor(true)}
                        onMouseLeave={() => setCursor(false)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#0E1117]/15 px-3 py-1 font-mono text-[11px] font-medium text-[#0E1117] transition hover:bg-[#0E1117] hover:text-white"
                      >
                        Repo
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-[#525866]">
                    {current.quote}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Auto-advancing Hairline Progress Bar */}
            <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-[#0E1117]/10">
              <motion.div
                key={activeIdx}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 6, ease: "linear" }}
                style={{ transformOrigin: "left" }}
                className="h-full bg-[#0E1117]"
              />
            </div>
          </div>

          {/* Monospace Origin Strip */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 border-t pt-5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors duration-1000 ${
              isLightText
                ? "border-white/15 text-white/75"
                : "border-[#0E1117]/15 text-[#1E2430]/75"
            }`}
          >
            <span>AI AGENTS · FULL-STACK</span>
            <span>{items.length} SHIPPED GITHUB BUILDS</span>
            <span>AWS · BEDROCK · AI SYSTEMS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
