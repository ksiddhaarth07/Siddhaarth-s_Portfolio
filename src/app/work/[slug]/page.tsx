import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FooterSection } from "@/components/sections/FooterSection";

export function generateStaticParams() {
  return PROFILE.projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROFILE.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-drafting pt-28 text-[#0E1117]">
      <article className="mx-auto max-w-5xl px-5 pb-16 sm:px-10">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4B5563] hover:text-[#0E1117]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all work
        </Link>

        {/* Hero Banner Card */}
        <div
          className="mt-8 rounded-3xl p-8 text-white shadow-xl sm:p-12"
          style={{
            background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="rounded-full bg-white/12 px-3 py-1 font-medium">
              {project.category}
            </span>
            <span className="font-mono text-white/75">{project.year}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-white/85 sm:text-lg">
            {project.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0E1117] transition hover:scale-105"
              >
                View on GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Live link
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-[#0E1117]/12 bg-white p-5"
            >
              <div className="text-xs text-[#4B5563]">{m.label}</div>
              <div className="mt-1 font-display text-2xl font-bold">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Narrative */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold">The Problem</h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              {project.problem}
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">The Build</h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-12 rounded-2xl border border-[#0E1117]/12 bg-white p-7">
          <h2 className="font-display text-2xl font-bold">Key Highlights</h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#0E1117]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-[#0E1117]/10 pt-5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[#F6F7F9] px-3 py-1 font-mono text-xs text-[#0E1117]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </article>
      <FooterSection />
    </main>
  );
}
