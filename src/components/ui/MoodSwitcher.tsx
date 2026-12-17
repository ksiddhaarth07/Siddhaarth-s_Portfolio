"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sun, Sunset, Moon } from "lucide-react";
import { Mood } from "@/data/profile";
import { useExperience } from "@/context/ExperienceContext";
import { soundEngine } from "@/lib/sound";

const MOODS: {
  id: Mood;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "day", label: "DAY", icon: Sun },
  { id: "dusk", label: "SUNSET", icon: Sunset },
  { id: "aurora", label: "NIGHT", icon: Moon },
];

const SEGMENT_BOUNDS: Record<Mood, { start: string; end: string }> = {
  day: { start: "11%", end: "50%" },
  dusk: { start: "50%", end: "89%" },
  aurora: { start: "89%", end: "11%" },
};

export function MoodSwitcher() {
  const { mood, setMood, setCursor } = useExperience();
  const isLightText = mood !== "day";
  const bounds = SEGMENT_BOUNDS[mood];

  return (
    <div
      role="radiogroup"
      aria-label="Sky lighting mode"
      className={`flex flex-col items-center gap-2.5 select-none transition-colors duration-500 ${
        isLightText ? "text-white" : "text-[#0E1117]"
      }`}
    >
      {/* 3 Icons + Tiny Space Mono Labels */}
      <div className="flex items-center gap-7 sm:gap-9">
        {MOODS.map((item) => {
          const Icon = item.icon;
          const active = mood === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => {
                setMood(item.id);
                soundEngine.playClick();
              }}
              onMouseEnter={() => {
                soundEngine.playHover();
                setCursor(true);
              }}
              onMouseLeave={() => setCursor(false)}
              className="group flex flex-col items-center gap-1.5"
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                  active
                    ? "border-current/70 opacity-100"
                    : "border-transparent opacity-55 hover:opacity-95"
                }`}
              >
                <Icon className="h-[17px] w-[17px] stroke-[1.6]" />
              </span>
              <span
                className={`font-mono text-[10.5px] tracking-[0.14em] transition-opacity ${
                  active
                    ? "opacity-100 font-bold"
                    : "opacity-55 group-hover:opacity-90"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dynamic 7-Second Hairline Track with 3 Tick Marks + Continuously Gliding Dot */}
      <div className="relative flex h-3 w-52 items-center">
        {/* Base Track */}
        <div className="h-[1px] w-full bg-current/30" />

        {/* Dynamic 7s Active Progress Bar */}
        <motion.div
          key={`fill-${mood}`}
          initial={{ width: bounds.start }}
          animate={{ width: bounds.end }}
          transition={{ duration: 7, ease: "linear" }}
          className="absolute left-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current/85"
        />

        {/* 3 vertical hairline ticks */}
        <span className="absolute left-[11%] h-2 w-[1px] bg-current/40" />
        <span className="absolute left-[50%] h-2 w-[1px] bg-current/40" />
        <span className="absolute left-[89%] h-2 w-[1px] bg-current/40" />

        {/* Continuously Gliding 7-Second Indicator Dot */}
        <motion.span
          key={`dot-${mood}`}
          initial={{ left: bounds.start }}
          animate={{ left: bounds.end }}
          transition={{ duration: 7, ease: "linear" }}
          className="absolute top-1/2 h-[7.5px] w-[7.5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current shadow-[0_0_8px_currentColor]"
        />
      </div>
    </div>
  );
}
