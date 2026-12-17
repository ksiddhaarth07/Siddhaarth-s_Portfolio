"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useExperience } from "@/context/ExperienceContext";
import { soundEngine } from "@/lib/sound";

/**
 * 3D Cloud-Jump & Orbital Spinning Work Showcase:
 * - Monumental "Selected Work." headline behind Siddhaarth
 * - Siddhaarth leaps upward out of a multi-layer billowing cloud bank on scroll
 * - All 6 flagship project cards orbit smoothly around him in 3D cylindrical perspective
 *   with real front/back z-index sorting (passing behind and in front of him) at locked 60Hz
 * - Interactive drag-to-spin + hover pause + direct click into any case study
 */
export function OrbitalWorkStage() {
  const { mood, setCursor } = useExperience();
  const isLightText = mood !== "day";
  const stageRef = useRef<HTMLDivElement>(null);

  // Scroll-driven cloud-jump entrance
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    mass: 0.6,
  });

  const jumpY = useTransform(smoothProgress, [0, 1], [175, 0]);
  const jumpScale = useTransform(smoothProgress, [0, 1], [0.82, 1]);
  const jumpRotate = useTransform(smoothProgress, [0, 1], [-5, 0]);
  const leftCloudX = useTransform(smoothProgress, [0, 1], [0, -42]);
  const rightCloudX = useTransform(smoothProgress, [0, 1], [0, 42]);
  const cloudScale = useTransform(smoothProgress, [0, 1], [0.9, 1.06]);

  // 60Hz GPU-only orbital carousel refs (mutates DOM transforms directly to avoid React re-renders per frame)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const angleRef = useRef<number>(0);
  const velocityRef = useRef<number>(0.36); // rad/s base spin
  const isPausedRef = useRef<boolean>(false);
  const draggingRef = useRef<boolean>(false);
  const lastPointerXRef = useRef<number>(0);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  useEffect(() => {
    const stageEl = stageRef.current;
    let inView = true;
    const observer =
      stageEl && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
            },
            { rootMargin: "220px 0px" }
          )
        : null;
    if (stageEl && observer) observer.observe(stageEl);

    let rafId = 0;
    let lastTime = performance.now();
    const projects = PROFILE.projects.slice(0, 6);
    const count = projects.length;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (inView) {
        if (!draggingRef.current) {
          const targetVel = isPausedRef.current ? 0 : 0.36;
          velocityRef.current += (targetVel - velocityRef.current) * Math.min(1, dt * 5);
          angleRef.current += velocityRef.current * dt;
        }

        const stageWidth = stageRef.current?.clientWidth ?? 1100;
        const isMobileStage = stageWidth < 640;
        const radiusX = isMobileStage
          ? Math.min(Math.max(stageWidth * 0.29, 98), 124)
          : Math.min(Math.max(stageWidth * 0.33, 155), 420);
        const radiusY = isMobileStage
          ? 24
          : Math.min(Math.max(stageWidth * 0.038, 22), 46);

        for (let i = 0; i < count; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;

          const theta = angleRef.current + (i / count) * Math.PI * 2;
          const sinT = Math.sin(theta);
          const cosT = Math.cos(theta); // -1 (back) to +1 (front)

          const x = sinT * radiusX;
          const y = cosT * radiusY + Math.sin(theta * 2) * 10;
          const scale = 0.62 + (cosT + 1) * 0.22; // 0.62 -> 1.06
          const rotateY = -sinT * 42; // curved cylindrical perspective
          const opacity = 0.42 + (cosT + 1) * 0.29; // 0.42 -> 1.0

          // Real depth sorting: Siddhaarth sits at z-index 25
          // Back arc (cosT < 0) passes BEHIND him (12..22), front arc passes IN FRONT (30..42)
          const zIndex = cosT >= 0 ? Math.round(30 + cosT * 12) : Math.round(12 + (cosT + 1) * 10);

          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0px) perspective(1100px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(zIndex);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastPointerXRef.current = e.clientX;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPointerXRef.current;
    lastPointerXRef.current = e.clientX;
    angleRef.current += dx * 0.0055;
    velocityRef.current = dx * 0.035;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const cloudFillMain =
    mood === "aurora"
      ? "rgba(210, 228, 255, 0.28)"
      : mood === "dusk"
      ? "rgba(255, 228, 210, 0.55)"
      : "rgba(255, 255, 255, 0.88)";

  const cloudFillSoft =
    mood === "aurora"
      ? "rgba(165, 198, 255, 0.16)"
      : mood === "dusk"
      ? "rgba(255, 200, 175, 0.35)"
      : "rgba(255, 255, 255, 0.65)";

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="relative mx-auto flex min-h-[640px] w-full max-w-7xl select-none flex-col items-center justify-center overflow-visible px-4 pb-10 pt-10 cursor-grab active:cursor-grabbing sm:min-h-[720px] sm:pt-14"
    >
      {/* Monumental "Selected Work." Headline Behind Siddhaarth's Head */}
      <div className="pointer-events-none absolute top-4 z-10 w-full text-center sm:top-6">
        <h2
          className={`font-display text-[clamp(3.1rem,9vw,8.2rem)] font-medium leading-[0.95] tracking-[-0.04em] transition-colors duration-1000 ${
            isLightText
              ? "text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.32)]"
              : "text-[#0E1117]"
          }`}
        >
          Selected Work.
        </h2>
        <p
          className={`mt-2 font-mono text-[11px] tracking-[0.22em] uppercase transition-colors duration-1000 ${
            isLightText ? "text-white/70" : "text-[#0E1117]/65"
          }`}
        >
          DRAG OR HOVER TO INSPECT ORBITING BUILDS
        </p>
      </div>

      {/* Central 3D Orbital Arena */}
      <div className="relative mt-16 flex h-[480px] w-full items-center justify-center sm:mt-20 sm:h-[540px]">
        {/* Back Volumetric Cloud Burst Layer (Pure GPU radial-gradient puffs — zero CPU feGaussianBlur!) */}
        <motion.div
          aria-hidden="true"
          style={{ scale: cloudScale, x: leftCloudX }}
          className="pointer-events-none absolute bottom-2 left-1/2 z-15 h-44 w-[520px] -translate-x-1/2 will-change-transform sm:w-[680px]"
        >
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse 30% 42% at 28% 72%, ${cloudFillSoft} 0%, transparent 72%),
                radial-gradient(ellipse 36% 48% at 50% 62%, ${cloudFillMain} 0%, transparent 72%),
                radial-gradient(ellipse 30% 42% at 72% 72%, ${cloudFillSoft} 0%, transparent 72%),
                radial-gradient(ellipse 24% 40% at 39% 54%, ${cloudFillMain} 0%, transparent 70%),
                radial-gradient(ellipse 24% 38% at 61% 56%, ${cloudFillMain} 0%, transparent 70%)
              `,
            }}
          />
        </motion.div>

        {/* Subtle Glowing Orbital Ring Guide */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 z-10 h-[150px] w-[min(86vw,820px)] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-1000 ${
            isLightText ? "border-white/12" : "border-[#0E1117]/10"
          }`}
          style={{ transform: "translate(-50%, -45%) rotateX(72deg)" }}
        />

        {/* Siddhaarth Meditating Calmly Between the Clouds + Gentle Levitation (z-index 25) */}
        <motion.div
          style={{
            y: jumpY,
            scale: jumpScale,
            rotate: jumpRotate,
          }}
          className="pointer-events-none relative z-[25] mt-8 flex items-center justify-center will-change-transform"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[220px] will-change-transform sm:w-[355px]"
          >
            <img
              src="/assets/siddhaarth-meditate-3d.png"
              alt="Siddhaarth meditating calmly between the clouds while project cards orbit around him"
              draggable={false}
              className="h-auto w-full object-contain drop-shadow-[0_24px_38px_rgba(14,17,23,0.34)]"
            />
          </motion.div>
        </motion.div>

        {/* Front Billowing Cloud Puff Accents (Pure GPU radial-gradient puffs — zero CPU feGaussianBlur!) */}
        <motion.div
          aria-hidden="true"
          style={{ scale: cloudScale, x: rightCloudX }}
          className="pointer-events-none absolute -bottom-2 left-1/2 z-[26] h-32 w-[460px] -translate-x-1/2 will-change-transform sm:w-[620px]"
        >
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse 32% 48% at 27% 68%, ${cloudFillMain} 0%, transparent 72%),
                radial-gradient(ellipse 36% 42% at 50% 76%, ${cloudFillSoft} 0%, transparent 72%),
                radial-gradient(ellipse 32% 48% at 73% 68%, ${cloudFillMain} 0%, transparent 72%)
              `,
            }}
          />
        </motion.div>

        {/* 3D Orbiting Project Cards (Dynamically Sorted Behind & In Front of Siddhaarth) */}
        {PROFILE.projects.slice(0, 6).map((project, idx) => {
          const isHovered = hoveredSlug === project.slug;
          return (
            <div
              key={project.slug}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                isPausedRef.current = true;
                setHoveredSlug(project.slug);
                soundEngine.playHover();
                setCursor(true);
              }}
              onMouseLeave={() => {
                isPausedRef.current = false;
                setHoveredSlug(null);
                setCursor(false);
              }}
              className="absolute left-1/2 top-1/2 -ml-[102px] -mt-[74px] w-[204px] will-change-transform sm:-ml-[148px] sm:-mt-[96px] sm:w-[296px]"
            >
              <Link
                href={`/work/${project.slug}`}
                onClick={() => {
                  soundEngine.playClick();
                  setCursor(false);
                }}
                className={`group relative flex h-[148px] flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-white shadow-[0_22px_50px_rgba(0,0,0,0.34)] transition-all duration-200 sm:h-[192px] sm:p-5 ${
                  isHovered
                    ? "scale-[1.04] border-white/45 ring-2 ring-white/25"
                    : "border-white/20"
                }`}
                style={{
                  background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
                }}
              >
                {/* Luminous radial accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full"
                  style={{
                    background: `radial-gradient(circle, ${project.accent}66 0%, transparent 70%)`,
                  }}
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/25 px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-white/90">
                    <Sparkles className="h-2.5 w-2.5" style={{ color: project.accent }} />
                    {project.category}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#0E1117]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-2xl font-bold leading-tight tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80">
                    {project.tagline}
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[10px] text-white/75">
                  <span>{project.metrics[0]?.value ?? project.year}</span>
                  <span>{project.stack[0]}</span>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
