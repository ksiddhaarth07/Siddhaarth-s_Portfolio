"use client";

import React, { useEffect, useMemo, useRef } from "react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Cloud,
  Code2,
  Layers,
  Trophy,
} from "lucide-react";
import { CertificationItem, PROFILE } from "@/data/profile";
import { useExperience } from "@/context/ExperienceContext";
import { soundEngine } from "@/lib/sound";

const CARD_STRIDE = 370;

const BACK_CLOUD_VARIANTS = [
  { w: 740, h: 250, y: 12, scale: 0.92, opacity: 0.72, overlap: "-mx-16" },
  { w: 920, h: 310, y: -14, scale: 1.08, opacity: 0.86, overlap: "-mx-24" },
  { w: 660, h: 225, y: 22, scale: 0.85, opacity: 0.68, overlap: "-mx-14" },
  { w: 860, h: 285, y: -4, scale: 1.02, opacity: 0.82, overlap: "-mx-20" },
  { w: 780, h: 265, y: 8, scale: 0.96, opacity: 0.76, overlap: "-mx-18" },
  { w: 940, h: 320, y: -18, scale: 1.1, opacity: 0.88, overlap: "-mx-24" },
];

const FRONT_CLOUD_VARIANTS = [
  { w: 680, h: 175, y: 12, scale: 0.94, opacity: 0.84, overlap: "-mx-20" },
  { w: 820, h: 205, y: 2, scale: 1.04, opacity: 0.92, overlap: "-mx-28" },
  { w: 620, h: 165, y: 18, scale: 0.88, opacity: 0.78, overlap: "-mx-16" },
  { w: 780, h: 195, y: 6, scale: 1.0, opacity: 0.88, overlap: "-mx-24" },
  { w: 840, h: 210, y: 0, scale: 1.06, opacity: 0.94, overlap: "-mx-28" },
  { w: 700, h: 180, y: 10, scale: 0.94, opacity: 0.82, overlap: "-mx-20" },
];

function IssuerBadge({ issuer, accent }: { issuer: string; accent: string }) {
  if (issuer.startsWith("IBM")) {
    return (
      <span
        className="font-mono text-xl font-black tracking-[0.14em] text-white"
        style={{ textShadow: `0 0 14px ${accent}AA` }}
      >
        IBM
      </span>
    );
  }
  if (issuer.startsWith("Amazon")) {
    return (
      <span
        className="font-display text-xl font-extrabold tracking-tight text-amber-300"
        style={{ textShadow: "0 0 16px rgba(251,191,36,0.75)" }}
      >
        aws
      </span>
    );
  }
  if (issuer.startsWith("HP")) {
    return (
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0096D6] font-display text-sm font-black italic text-white shadow-[0_0_16px_rgba(0,150,214,0.75)]">
        hp
      </span>
    );
  }
  return (
    <span
      className="font-mono text-sm font-extrabold tracking-[0.12em] uppercase text-white"
      style={{ textShadow: `0 0 14px ${accent}AA` }}
    >
      {issuer}
    </span>
  );
}

/**
 * Glassmorphic Neon-Rimmed Certificate Card floating directly over the live sky & clouds
 */
function GlassNeonCertificate({
  cert,
  tiltDeg,
  bobDelay,
  onHover,
}: {
  cert: CertificationItem;
  tiltDeg: number;
  bobDelay: number;
  onHover: (hovering: boolean) => void;
}) {
  return (
    <div className="relative flex w-[296px] shrink-0 items-center justify-center px-3 py-3 sm:w-[370px] sm:px-4 sm:py-4">
      <div
        className="honor-bob relative w-full"
        style={{ animationDelay: `${bobDelay}s` }}
      >
        <div
          onMouseEnter={() => {
            soundEngine.playHover();
            onHover(true);
          }}
          onMouseLeave={() => onHover(false)}
          style={{
            transform: `perspective(1000px) rotateY(${tiltDeg}deg) rotateX(4deg)`,
            boxShadow: `0 22px 46px rgba(6,10,20,0.42), 0 0 28px ${cert.accent}38, inset 0 1px 0 rgba(255,255,255,0.34), inset 0 0 22px ${cert.accent}24`,
            borderColor: `${cert.accent}99`,
            background: `linear-gradient(142deg, rgba(255,255,255,0.16) 0%, rgba(10,16,28,0.76) 46%, ${cert.deckGradient[0]}D6 100%)`,
          }}
          className="group relative flex h-[188px] w-full flex-col justify-between overflow-hidden rounded-[22px] border p-4 text-white transition-all duration-300 ease-out hover:-translate-y-2.5 hover:scale-[1.03] sm:h-[206px] sm:p-5"
        >
          {/* Neon Top & Bottom Specular Edge Beams */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full opacity-95"
            style={{
              background: `linear-gradient(90deg, transparent, ${cert.accent}, #FFFFFF, ${cert.accent}, transparent)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-0 h-[2px] rounded-full opacity-85"
            style={{
              background: `linear-gradient(90deg, transparent, ${cert.accent}, transparent)`,
            }}
          />

          {/* Diagonal Glass Specular Glint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/16 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />

          {/* Colored Neon Ambient Bloom Inside Glass */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full opacity-65 transition-opacity duration-300 group-hover:opacity-95"
            style={{
              background: `radial-gradient(circle, ${cert.accent}66 0%, transparent 70%)`,
            }}
          />

          {/* Top Row: Issuer Logo + Green Verified Pill */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <IssuerBadge issuer={cert.issuer} accent={cert.accent} />
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-200">
              <CheckCircle2 className="h-3 w-3 text-[#2CF5A4]" />
              Verified
            </span>
          </div>

          {/* Center: Neon-Lit Achievement Title */}
          <h3
            className="relative z-10 line-clamp-2 font-display text-[19px] font-bold leading-snug tracking-tight text-white"
            style={{
              textShadow: `0 0 18px ${cert.accent}75, 0 2px 8px rgba(0,0,0,0.65)`,
            }}
          >
            {cert.title}
          </h3>

          {/* Bottom Row: Date + View Certificate Button */}
          <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/80">
              <Calendar className="h-3.5 w-3.5 text-white/60" />
              {cert.date}
            </span>

            {cert.credentialUrl ? (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.playClick();
                }}
                className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-black/35 px-3 py-1 font-mono text-[10.5px] font-medium text-white transition hover:border-white hover:bg-white hover:text-[#0B0F1A]"
              >
                View Certificate
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/30 px-3 py-1 font-mono text-[10px] text-white/80">
                LinkedIn Verified
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Section 6 — Wall of Honors ("Honors in the Clouds."):
 * - Zero boxed background: floats directly over the continuous live timed sky
 * - Realistic multi-layer mood-lit cumulus cloud billows drifting at locked 60Hz
 * - All 12 real LinkedIn certifications gliding across 2 parallax lanes as glassmorphic
 *   neon-rimmed plaques with luminous achievement typography
 */
export function WallOfHonorsSection() {
  const { mood, setCursor } = useExperience();
  const isLightText = mood !== "day";
  const certs = PROFILE.certifications;

  const backRow = useMemo(() => certs.filter((_, i) => i % 2 === 0), [certs]);
  const frontRow = useMemo(() => certs.filter((_, i) => i % 2 === 1), [certs]);

  const stageRef = useRef<HTMLDivElement>(null);
  const backTrackRef = useRef<HTMLDivElement>(null);
  const frontTrackRef = useRef<HTMLDivElement>(null);
  const cloudBackRef = useRef<HTMLDivElement>(null);
  const cloudFrontRef = useRef<HTMLDivElement>(null);

  const backOffsetRef = useRef<number>(60);
  const frontOffsetRef = useRef<number>(210);
  const cloudBackOffsetRef = useRef<number>(0);
  const cloudFrontOffsetRef = useRef<number>(180);

  const backPausedRef = useRef<boolean>(false);
  const frontPausedRef = useRef<boolean>(false);

  // Mood-synced atmospheric cloud lighting so foreground clouds match the live sky behind
  const cloudBackFilter =
    mood === "aurora"
      ? "brightness(0.45) contrast(1.1) saturate(0.75) hue-rotate(12deg)"
      : mood === "dusk"
      ? "sepia(0.32) saturate(1.25) hue-rotate(-16deg) brightness(0.92)"
      : "brightness(1.03) contrast(0.98)";

  const cloudFrontFilter =
    mood === "aurora"
      ? "brightness(0.55) contrast(1.12) saturate(0.8) hue-rotate(10deg)"
      : mood === "dusk"
      ? "sepia(0.28) saturate(1.22) hue-rotate(-14deg) brightness(0.96)"
      : "brightness(1.05) contrast(1.0)";

  // Single locked-60Hz rAF loop driving both glass certificate lanes + realistic drifting clouds
  useEffect(() => {
    const stageEl = stageRef.current;
    let inView = true;
    const observer =
      stageEl && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
            },
            { rootMargin: "200px 0px" }
          )
        : null;
    if (stageEl && observer) observer.observe(stageEl);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let last = performance.now();

    const cloudLoopW = 1680;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (inView && !reduceMotion) {
        const stride = window.innerWidth < 640 ? 296 : CARD_STRIDE;
        const backLoopW = backRow.length * stride;
        const frontLoopW = frontRow.length * stride;

        if (!backPausedRef.current) {
          backOffsetRef.current = (backOffsetRef.current + 26 * dt) % backLoopW;
        }
        if (!frontPausedRef.current) {
          frontOffsetRef.current = (frontOffsetRef.current + 38 * dt) % frontLoopW;
        }

        cloudBackOffsetRef.current = (cloudBackOffsetRef.current + 14 * dt) % cloudLoopW;
        cloudFrontOffsetRef.current = (cloudFrontOffsetRef.current + 24 * dt) % cloudLoopW;

        if (backTrackRef.current) {
          backTrackRef.current.style.transform = `translate3d(-${backOffsetRef.current.toFixed(1)}px, 0, 0)`;
        }
        if (frontTrackRef.current) {
          frontTrackRef.current.style.transform = `translate3d(-${frontOffsetRef.current.toFixed(1)}px, 0, 0)`;
        }
        if (cloudBackRef.current) {
          cloudBackRef.current.style.transform = `translate3d(-${cloudBackOffsetRef.current.toFixed(1)}px, 0, 0)`;
        }
        if (cloudFrontRef.current) {
          cloudFrontRef.current.style.transform = `translate3d(-${cloudFrontOffsetRef.current.toFixed(1)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [backRow.length, frontRow.length]);

  return (
    <section
      id="honors"
      ref={stageRef}
      className={`relative z-20 overflow-hidden py-16 transition-colors duration-1000 sm:py-24 ${
        isLightText ? "text-white" : "text-[#0E1117]"
      }`}
    >
      {/* Header Row Floating Directly Over the Live Timed Sky */}
      <div className="relative z-30 mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 sm:px-10 lg:flex-row lg:items-end">
        <div>
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase transition-colors duration-1000 ${
              isLightText
                ? "border-emerald-300/35 bg-black/25 text-emerald-200"
                : "border-[#0E1117]/15 bg-white/60 text-[#0E1117]"
            }`}
          >
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
            WALL OF HONORS
          </div>

          <h2 className="mt-4 font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            Honors in the{" "}
            <span
              className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text italic text-transparent"
              style={{ filter: "drop-shadow(0 2px 16px rgba(245,158,11,0.35))" }}
            >
              Clouds.
            </span>
          </h2>

          <p
            className={`mt-3 max-w-[50ch] text-sm leading-relaxed transition-colors duration-1000 sm:text-base ${
              isLightText ? "text-white/80" : "text-[#1E2430]/85"
            }`}
          >
            Verified certifications, hackathons and recognitions — each one
            earned, learned and cloud-synced here. Hover or tap any card to
            pause &amp; verify.
          </p>
        </div>

        {/* 4 Right-Aligned Exhibition Stats */}
        <div className="grid grid-cols-2 gap-x-7 gap-y-4 sm:grid-cols-4 lg:pb-1">
          {[
            { icon: Code2, value: String(certs.length), label: "Certifications" },
            { icon: Trophy, value: "6", label: "Global Issuers" },
            { icon: Layers, value: "5", label: "IBM Z Badges" },
            { icon: Cloud, value: "100%", label: "Verified" },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 shrink-0 text-amber-400" />
              <div>
                <div className="font-display text-lg font-bold leading-none">
                  {value}
                </div>
                <div
                  className={`mt-1 font-mono text-[10px] ${
                    isLightText ? "text-white/65" : "text-[#1E2430]/70"
                  }`}
                >
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

        {/* Full-Bleed Realistic Rolling Cloud Stage + 2 Parallax Glassmorphic Certificate Lanes */}
      <div
        className="relative mt-8 h-[615px] w-full overflow-hidden pb-24 sm:h-[645px]"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 0%, black 78%, rgba(0,0,0,0.45) 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 78%, rgba(0,0,0,0.45) 92%, transparent 100%)",
        }}
      >
        {/* LAYER 1: Photorealistic Backlit Volumetric Cloud Horizon (Behind Cards) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[160px] z-10 overflow-hidden pt-10"
        >
          <div
            ref={cloudBackRef}
            className="flex w-max items-end will-change-transform"
          >
            {BACK_CLOUD_VARIANTS.map((v, i) => (
              <div
                key={`cback-${i}`}
                className={`honor-bob shrink-0 ${v.overlap}`}
                style={{
                  animationDelay: `${-((i * 1.35) % 5.6)}s`,
                  animationDuration: `${5.8 + (i % 3) * 1.2}s`,
                  opacity: v.opacity,
                }}
              >
                <img
                  src="/assets/cloud-bank-real.png"
                  alt=""
                  draggable={false}
                  style={{
                    width: v.w,
                    height: v.h,
                    transform: `translateY(${v.y}px) scale(${v.scale})`,
                    filter: cloudBackFilter,
                  }}
                  className="max-w-none select-none object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* LAYER 2: Back Parallax Lane of Glassmorphic Neon Certificates */}
        <div className="relative z-20 pt-2 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div
            ref={backTrackRef}
            className="flex w-max items-center will-change-transform"
          >
            {[...backRow, ...backRow, ...backRow].map((cert, i) => (
              <GlassNeonCertificate
                key={`back-${cert.id}-${i}`}
                cert={cert}
                tiltDeg={i % 2 === 0 ? -7 : 7}
                bobDelay={-((i * 1.4) % 5.6)}
                onHover={(hovering) => {
                  backPausedRef.current = hovering;
                  setCursor(hovering);
                }}
              />
            ))}
          </div>
        </div>

        {/* LAYER 3: Front Parallax Lane of Glassmorphic Neon Certificates */}
        <div className="relative z-30 -mt-5 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div
            ref={frontTrackRef}
            className="flex w-max items-center will-change-transform"
          >
            {[...frontRow, ...frontRow, ...frontRow].map((cert, i) => (
              <GlassNeonCertificate
                key={`front-${cert.id}-${i}`}
                cert={cert}
                tiltDeg={i % 2 === 0 ? 6 : -6}
                bobDelay={-((i * 1.9 + 2.1) % 5.6)}
                onHover={(hovering) => {
                  frontPausedRef.current = hovering;
                  setCursor(hovering);
                }}
              />
            ))}
          </div>
        </div>

        {/* LAYER 4: Foreground Photorealistic Cloud Billows — Cushioned Beneath Cards (Zero Text Overlap) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[35] overflow-hidden pt-12"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)",
          }}
        >
          <div
            ref={cloudFrontRef}
            className="flex w-max items-end will-change-transform"
          >
            {FRONT_CLOUD_VARIANTS.map((v, i) => (
              <div
                key={`cfront-${i}`}
                className={`honor-bob shrink-0 ${v.overlap}`}
                style={{
                  animationDelay: `${-((i * 1.7 + 0.8) % 5.6)}s`,
                  animationDuration: `${5.2 + (i % 3) * 1.1}s`,
                  opacity: v.opacity,
                }}
              >
                <img
                  src="/assets/cloud-bank-real.png"
                  alt=""
                  draggable={false}
                  style={{
                    width: v.w,
                    height: v.h,
                    transform: `translateY(${v.y}px) scale(${v.scale})`,
                    filter: cloudFrontFilter,
                  }}
                  className="max-w-none select-none object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
