"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useExperience } from "@/context/ExperienceContext";
import { soundEngine } from "@/lib/sound";

export function Header() {
  const pathname = usePathname();
  const {
    mood,
    soundEnabled,
    toggleSound,
    menuOpen,
    setMenuOpen,
    setCursor,
    scrollProgress,
  } = useExperience();

  const isHome = pathname === "/";
  // Hide center "Siddhaarth" wordmark with a magical dissolve starting from Section 2
  const showCenterWordmark = !isHome || scrollProgress < 0.14;
  const isNight = isHome && mood === "aurora";
  const isSunset = isHome && mood === "dusk";

  // Adaptive color: crisp ink in Day, crisp white/peach in Sunset & Night across the continuous sky
  const textClass = isNight
    ? "text-[#F7C6B8]"
    : isSunset
    ? "text-white"
    : "text-[#0E1117]";

  const isMobileScrolled = isHome && scrollProgress > 0.12;

  return (
    <header
      role="banner"
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-all duration-300 sm:px-9 sm:py-6 ${textClass} ${
        isMobileScrolled
          ? "max-sm:border-b max-sm:border-white/10 max-sm:bg-[#0B0F1A]/82 max-sm:py-3 max-sm:text-white max-sm:shadow-md"
          : ""
      }`}
    >
      {/* Left: Bold Geometric SK Monogram (clean, borderless) */}
      <Link
        href="/"
        aria-label="Siddhaarth K — Home"
        onClick={() => {
          soundEngine.playClick();
          if (menuOpen) setMenuOpen(false);
        }}
        onMouseEnter={() => {
          soundEngine.playHover();
          setCursor(true);
        }}
        onMouseLeave={() => setCursor(false)}
        className="group flex h-9 w-9 items-center justify-center transition-transform duration-200 hover:scale-105"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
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
      </Link>

      {/* Center: Clean Wordmark — magically dissolves as you enter Section 2 */}
      <div className="pointer-events-none flex min-w-[120px] items-center justify-center">
        <AnimatePresence>
          {showCenterWordmark && (
            <motion.div
              key="center-wordmark"
              initial={{ opacity: 0, y: -8, scale: 0.94, filter: "blur(6px)" }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                letterSpacing: "-0.01em",
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                y: -14,
                scale: 1.08,
                letterSpacing: "0.26em",
                filter: "blur(8px)",
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto will-change-transform"
            >
              <Link
                href="/"
                onClick={() => {
                  soundEngine.playClick();
                  if (menuOpen) setMenuOpen(false);
                }}
                onMouseEnter={() => setCursor(true)}
                onMouseLeave={() => setCursor(false)}
                className="font-display text-[15px] font-medium transition-opacity hover:opacity-70"
              >
                Siddhaarth
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right: Borderless SOUND |||| + MENU */}
      <div className="flex items-center gap-6 sm:gap-7">
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? "Sound on" : "Sound off"}
          onMouseEnter={() => {
            soundEngine.playHover();
            setCursor(true);
          }}
          onMouseLeave={() => setCursor(false)}
          className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] uppercase transition-opacity hover:opacity-70"
        >
          <span>SOUND</span>
          <span className="flex h-3 items-end gap-[2.5px]" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`w-[2px] rounded-full bg-current transition-all ${
                  soundEnabled ? "eq-bar h-3" : "h-[4px] opacity-60"
                }`}
                style={{
                  animationDelay: soundEnabled ? `${i * 0.14}s` : undefined,
                }}
              />
            ))}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="site-menu-dialog"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onMouseEnter={() => {
            soundEngine.playHover();
            setCursor(true);
          }}
          onMouseLeave={() => setCursor(false)}
          className="font-display text-[15px] font-semibold tracking-[0.04em] uppercase transition-opacity hover:opacity-70"
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>
    </header>
  );
}
