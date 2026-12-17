"use client";

import React from "react";
import { PROFILE } from "@/data/profile";
import { useExperience } from "@/context/ExperienceContext";

export function LaptopPortalSection() {
  const { mood } = useExperience();
  const isLightText = mood !== "day";

  return (
    <section
      id="stack"
      className={`relative z-20 overflow-hidden py-20 transition-colors duration-1000 sm:py-28 ${
        isLightText ? "text-white" : "text-[#0E1117]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span
              className={`font-mono text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors duration-1000 ${
                isLightText ? "text-[#2CF5A4]" : "text-[#0E1117]/70"
              }`}
            >
              PRODUCTION STACK · ARCHITECTURE
            </span>
            <h2 className="mt-3 font-display text-[2.1rem] font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-6xl sm:leading-[1.02]">
              Engineered to hold up
              <br />
              under real load.
            </h2>
            <p
              className={`mt-5 max-w-[54ch] text-base leading-relaxed transition-colors duration-1000 ${
                isLightText ? "text-white/82" : "text-[#1E2430]/85"
              }`}
            >
              Combining TypeScript precision, Python AI workflows, and AWS
              serverless architecture—every layer from Bedrock agent guardrails
              to deterministic evaluation harnesses is built for speed and
              clarity.
            </p>
          </div>
          <div
            className={`font-mono text-xs tracking-[0.16em] uppercase transition-colors duration-1000 ${
              isLightText ? "text-white/60" : "text-[#0E1117]/55"
            }`}
          >
            60HZ · SERVERLESS · REPRODUCIBLE
          </div>
        </div>
      </div>

      {/* Dual-Row Full-Bleed Infinite Engineering Stack Marquee Floating Directly on the Sky */}
      <div className="mt-14 space-y-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee-left flex w-max gap-3.5 will-change-transform">
          {[...PROFILE.techMarqueeRow1, ...PROFILE.techMarqueeRow1].map(
            (item, idx) => (
              <div
                key={`${item}-${idx}`}
                className={`rounded-full border px-6 py-2.5 font-display text-base font-bold tracking-tight shadow-sm transition-colors duration-1000 sm:text-lg ${
                  isLightText
                    ? "border-white/20 bg-black/35 text-white"
                    : "border-[#0E1117]/15 bg-white/80 text-[#0E1117]"
                }`}
              >
                {item}
              </div>
            )
          )}
        </div>

        <div className="animate-marquee-right flex w-max gap-3.5 will-change-transform">
          {[...PROFILE.techMarqueeRow2, ...PROFILE.techMarqueeRow2].map(
            (item, idx) => (
              <div
                key={`${item}-${idx}`}
                className={`rounded-full border px-6 py-2.5 font-mono text-xs font-medium shadow-sm transition-colors duration-1000 sm:text-sm ${
                  isLightText
                    ? "border-[#2CF5A4]/40 bg-[#0B1F1C]/65 text-[#2CF5A4]"
                    : "border-[#0E1117]/18 bg-[#0E1117]/88 text-[#2CF5A4]"
                }`}
              >
                {item}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
