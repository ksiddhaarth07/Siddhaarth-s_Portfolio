"use client";

import React from "react";
import { useExperience } from "@/context/ExperienceContext";
import { LiquidSkyCanvas } from "@/components/three/LiquidSkyCanvas";
import { SkyAtmosphereCanvas } from "@/components/ui/SkyAtmosphereCanvas";

/**
 * Continuous Full-Site Timed Sky Backdrop:
 * Keeps the live WebGL moving clouds, Day/Sunset/Night cycle, and sequential
 * Night comets flowing seamlessly behind every section.
 * Automatically pauses rendering while the opaque Hero sky covers 100% of the viewport
 * so only ONE WebGL sky shader runs at 60Hz at any time.
 */
export function GlobalTimedSkyBackdrop() {
  const { mood, scrollProgress } = useExperience();
  const isBackdropActive = scrollProgress > 0.64;

  const scrimClass =
    mood === "aurora"
      ? "bg-[#050914]/30"
      : mood === "dusk"
      ? "bg-[#140D1A]/18"
      : "bg-white/16";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <LiquidSkyCanvas mood={mood} active={isBackdropActive} />
      <SkyAtmosphereCanvas mood={mood} active={isBackdropActive} />
      <div
        className={`absolute inset-0 transition-colors duration-1000 ${scrimClass}`}
      />
    </div>
  );
}
