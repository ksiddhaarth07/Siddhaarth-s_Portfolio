"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useExperience } from "@/context/ExperienceContext";
import { soundEngine } from "@/lib/sound";

export function FooterSection() {
  const { setCursor } = useExperience();
  const [istTime, setIstTime] = useState<string>("--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  const scrollToTop = () => {
    setCursor(false);
    soundEngine.playWhoosh();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer role="contentinfo" className="relative z-20 px-4 pb-6 pt-16 sm:px-8 sm:pb-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#0B0E14] px-6 pb-8 pt-12 text-white shadow-2xl ring-1 ring-white/10 sm:px-12 sm:pt-16">
        {/* Top CTA Row */}
        <div className="relative z-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div>
            <p className="text-sm text-white/60">Still scrolling? Good sign.</p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              Got something ambitious in mind?
            </h2>
          </div>
          <Link
            href="/contact"
            onClick={() => soundEngine.playClick()}
            onMouseEnter={() => setCursor(true, "Say hi")}
            onMouseLeave={() => setCursor(false)}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#2CF5A4] px-6 py-3 text-sm font-bold text-[#0E1117] transition hover:scale-105"
          >
            Start a conversation
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4-Column Metadata Grid */}
        <div className="relative z-10 mt-10 grid grid-cols-2 gap-8 text-sm md:grid-cols-4">
          <div>
            <div className="mb-3 font-medium text-white/45">Pages</div>
            <ul className="space-y-2 text-white/85">
              <li>
                <Link href="/" className="hover:text-[#2CF5A4]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#2CF5A4]">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#2CF5A4]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#2CF5A4]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="mb-3 font-medium text-white/45">Social</div>
            <ul className="space-y-2 text-white/85">
              <li>
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#2CF5A4]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#2CF5A4]"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.googleDev}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#2CF5A4]"
                >
                  Google Dev
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.email}
                  className="break-all text-xs hover:text-[#2CF5A4] sm:break-normal sm:text-sm"
                >
                  {PROFILE.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="mb-3 font-medium text-white/45">Local time</div>
            <div className="font-mono text-base text-white">
              {istTime} IST
            </div>
            <div className="mt-1 font-mono text-xs text-white/50">
              GMT +5:30 · India
            </div>
          </div>

          <div>
            <div className="mb-3 font-medium text-white/45">Status</div>
            <div className="flex items-start gap-2 text-white/90 sm:items-center">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#2CF5A4] sm:mt-0" />
              <span>{PROFILE.availability}</span>
            </div>
          </div>
        </div>

        {/* Monumental Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-12 select-none text-center font-display text-[clamp(2rem,10vw,9.5rem)] font-extrabold leading-none tracking-[-0.04em] text-white/[0.06]"
        >
          siddhaarthk.dev
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="relative z-10 mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <div>© {new Date().getFullYear()} {PROFILE.name}. Crafted with Next.js & Three.js.</div>
          <button
            type="button"
            onClick={scrollToTop}
            onMouseEnter={() => setCursor(true, "Top")}
            onMouseLeave={() => setCursor(false)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-medium text-white/85 transition hover:border-[#2CF5A4] hover:text-[#2CF5A4]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
