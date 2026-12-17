"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useExperience } from "@/context/ExperienceContext";

export function CustomCursor() {
  const pathname = usePathname();
  const { cursorActive, mood, setCursor } = useExperience();
  const [visible, setVisible] = useState(false);

  // Automatically clear any stuck hover label (e.g. "See project") when navigating routes
  useEffect(() => {
    setCursor(false, null);
  }, [pathname, setCursor]);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 380, damping: 30, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 380, damping: 30, mass: 0.45 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY]);

  if (!visible) return null;

  const dotColor =
    mood === "aurora"
      ? "#F5B8A8"
      : mood === "dusk"
      ? "#FFFFFF"
      : "#9C7D46";

  return (
    <motion.div
      style={{ x, y }}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden -translate-x-1/2 -translate-y-1/2 md:block"
    >
      <motion.div
        animate={{
          width: cursorActive ? 38 : 16,
          height: cursorActive ? 38 : 16,
          opacity: cursorActive ? 0.35 : 0.9,
        }}
        transition={{ duration: 0.2 }}
        style={{ backgroundColor: dotColor }}
        className="rounded-full"
      />
    </motion.div>
  );
}
