"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useExperience } from "@/context/ExperienceContext";
import { OrbitalWorkStage } from "@/components/sections/OrbitalWorkStage";
import { soundEngine } from "@/lib/sound";

// Balanced 12-column asymmetric Swiss Bento rhythm for 10 repos:
// Row 1: 7 + 5 | Row 2: 4 + 4 + 4 | Row 3: 5 + 7 | Row 4: 4 + 4 + 4 (zero orphans!)
const BENTO_SPANS = [
  "md:col-span-6 lg:col-span-7", // 01 Modelshield (Wide Feature)
  "md:col-span-6 lg:col-span-5", // 02 AndonCore
  "md:col-span-6 lg:col-span-4", // 03 KuralKhata
  "md:col-span-6 lg:col-span-4", // 04 Scamtrace
  "md:col-span-6 lg:col-span-4", // 05 EvalAI
  "md:col-span-6 lg:col-span-5", // 06 Buy-Or-Wait
  "md:col-span-6 lg:col-span-7", // 07 Are-the-Campaigns-Working (Wide Feature)
  "md:col-span-6 lg:col-span-4", // 08 Email.AI
  "md:col-span-6 lg:col-span-4", // 09 AI_CodeReview_Premium_MVP
  "md:col-span-12 lg:col-span-4", // 10 Neura-Agent-Website
];

export function SelectedWorkSection() {
  const { setCursor, setHoveredProjectIndex, hoveredProjectIndex, mood } =
    useExperience();
  const isLightText = mood !== "day";

  return (
    <section
      id="work"
      className={`relative z-20 overflow-hidden py-16 transition-colors duration-1000 sm:py-24 ${
        isLightText ? "text-white" : "text-[#0E1117]"
      }`}
    >
      {/* 1. Animated Meditating Cloud-Orbit Showcase */}
      <OrbitalWorkStage />

      {/* 2. Asymmetric Swiss Editorial Bento Grid — All 10 GitHub Repos (Zero Orphans) */}
      <div className="mx-auto mt-10 max-w-7xl px-5 sm:mt-14 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span
              className={`font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-1000 ${
                isLightText ? "text-white/70" : "text-[#0E1117]/70"
              }`}
            >
              ALL GITHUB REPOSITORIES · {String(PROFILE.projects.length).padStart(2, "0")} BUILDS
            </span>
            <p
              className={`mt-2.5 max-w-[54ch] text-base transition-colors duration-1000 ${
                isLightText ? "text-white/85" : "text-[#1E2430]/85"
              }`}
            >
              Every repository I&apos;ve built and shipped—from AWS Bedrock
              gateways, governed AI agents, and LLM reliability evals to
              offline bilingual voice ledgers and FinTech decision engines.
            </p>
          </div>
          <a
            href={PROFILE.social.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => {
              soundEngine.playClick();
              setCursor(false, null);
            }}
            onMouseEnter={() => {
              soundEngine.playHover();
              setCursor(true);
            }}
            onMouseLeave={() => setCursor(false, null)}
            className="inline-flex items-center gap-2 rounded-full bg-[#0E1117] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:scale-105 hover:bg-[#2563EB] will-change-transform"
          >
            <Github className="h-4 w-4" />
            GitHub Profile
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* 12-Column Asymmetric Editorial Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {PROFILE.projects.map((project, idx) => {
            const isHovered = hoveredProjectIndex === idx;
            const isWideFeature = idx === 0 || idx === 6;
            const spanClass = BENTO_SPANS[idx] ?? "md:col-span-6 lg:col-span-4";
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                onMouseEnter={() => {
                  soundEngine.playHover();
                  setHoveredProjectIndex(idx);
                  setCursor(true);
                }}
                onMouseLeave={() => {
                  setHoveredProjectIndex(null);
                  setCursor(false, null);
                }}
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-white/15 p-6 text-white shadow-[0_16px_40px_rgba(0,0,0,0.22)] transition-all duration-300 hover:border-white/35 hover:shadow-[0_26px_58px_rgba(0,0,0,0.36)] will-change-transform sm:p-7 ${
                  isWideFeature ? "min-h-[300px]" : "min-h-[290px]"
                } ${spanClass}`}
                style={{
                  background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
                }}
              >
                {/* Luminous Top Accent Hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full opacity-55 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
                  }}
                />

                {/* Oversized Editorial Index Watermark (01..10) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-3 select-none font-display text-[5.5rem] font-extrabold leading-none tracking-tighter text-white/[0.06] transition-transform duration-500 group-hover:scale-105 sm:text-[6.5rem]"
                >
                  {indexLabel}
                </span>

                {/* Animated Diagonal Specular Sheen on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />

                {/* Lightweight Radial Accent Highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full transition-all duration-300 group-hover:scale-125"
                  style={{
                    background: `radial-gradient(circle, ${project.accent}52 0%, transparent 70%)`,
                    opacity: isHovered ? 0.95 : 0.42,
                  }}
                />

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: project.accent }}
                    />
                    <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[11px] font-medium tracking-wide">
                      {project.category}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-white/65">
                    {indexLabel} · {project.year}
                  </span>
                </div>

                {/* Middle Content (Links to Full Case Study) */}
                <Link
                  href={`/work/${project.slug}`}
                  onClick={() => {
                    soundEngine.playClick();
                    setHoveredProjectIndex(null);
                    setCursor(false, null);
                  }}
                  className="relative z-10 mt-7 block flex-1"
                >
                  {project.event && (
                    <div
                      className="mb-1.5 font-mono text-[11px] font-medium tracking-wide"
                      style={{ color: project.accent }}
                    >
                      {project.event}
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className={`min-w-0 flex-1 font-display font-extrabold leading-[1.08] tracking-tight break-words [overflow-wrap:anywhere] ${
                        isWideFeature
                          ? "text-2xl sm:text-4xl"
                          : "text-lg sm:text-2xl"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#0E1117]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-white/80">
                    {project.tagline}
                  </p>

                  {/* Editorial Metric Pills on Wide Feature Bento Cards */}
                  {isWideFeature && project.metrics.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-white/12 bg-black/20 px-3 py-1.5"
                        >
                          <div className="font-mono text-[9.5px] tracking-wider text-white/55 uppercase">
                            {m.label}
                          </div>
                          <div className="font-mono text-xs font-semibold text-white/95">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Link>

                {/* Bottom Row: Stack Tags + Embedded GitHub Repo Button */}
                <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/12 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10.5px] text-white/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.isPrivate ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 bg-black/25 px-2.5 py-1 font-mono text-[10.5px] text-white/75">
                      <Lock className="h-3 w-3" />
                      Private
                    </span>
                  ) : (
                    project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundEngine.playClick();
                        }}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[10.5px] font-medium text-white transition hover:bg-white hover:text-[#0E1117]"
                      >
                        <Github className="h-3 w-3" />
                        GitHub
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
