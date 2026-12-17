"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE, ProjectItem } from "@/data/profile";
import { useExperience } from "@/context/ExperienceContext";
import { soundEngine } from "@/lib/sound";
import { FooterSection } from "@/components/sections/FooterSection";

const CATEGORIES: ("All" | ProjectItem["category"])[] = [
  "All",
  "AWS & AI Systems",
  "AI Agents & Evals",
  "Voice & Full-Stack",
  "Security & FinTech",
];

export default function WorkPage() {
  const { setCursor } = useExperience();
  const [filter, setFilter] = useState<"All" | ProjectItem["category"]>("All");

  const filtered =
    filter === "All"
      ? PROFILE.projects
      : PROFILE.projects.filter((p) => p.category === filter);

  return (
    <main className="min-h-screen bg-drafting pt-28 text-[#0E1117]">
      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-10">
        <div className="max-w-3xl">
          <h1 className="font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-7xl">
            Work
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Selected engineering builds—from Tamil voice-first ledgers and
            adversarial AI evaluation harnesses to interactive 3D web studios.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setFilter(cat);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-[#0E1117] text-white"
                    : "border border-[#0E1117]/15 bg-white text-[#0E1117] hover:border-[#0E1117]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              onClick={() => soundEngine.playClick()}
              onMouseEnter={() => {
                soundEngine.playHover();
                setCursor(true, "Open case");
              }}
              onMouseLeave={() => setCursor(false)}
              className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-2xl p-7 text-white shadow-md transition-transform duration-300 hover:-translate-y-1.5"
              style={{
                background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
              }}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-white/12 px-3 py-1 font-medium">
                  {project.category}
                </span>
                <span className="font-mono text-white/65">{project.year}</span>
              </div>

              <div className="mt-10">
                {project.event && (
                  <div
                    className="mb-1 text-xs font-medium"
                    style={{ color: project.accent }}
                  >
                    {project.event}
                  </div>
                )}
                <div className="flex items-end justify-between gap-4">
                  <h2 className="font-display text-3xl font-extrabold">
                    {project.title}
                  </h2>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="mt-2.5 text-sm text-white/80">{project.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <FooterSection />
    </main>
  );
}
