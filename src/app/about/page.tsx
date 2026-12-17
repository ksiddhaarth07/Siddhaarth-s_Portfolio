import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FooterSection } from "@/components/sections/FooterSection";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-drafting pt-28 text-[#0E1117]">
      <div className="mx-auto max-w-5xl px-5 pb-16 sm:px-10">
        <h1 className="font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-7xl">
          About Siddhaarth
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-[#4B5563]">
          {PROFILE.hero.bio}
        </p>

        {/* Education & Journey */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-[#0E1117]/12 bg-white p-7">
            <h2 className="font-display text-2xl font-bold">Education</h2>
            <p className="mt-3 text-base font-medium text-[#0E1117]">
              B.E. Computer Science & Engineering
            </p>
            <p className="mt-1 text-sm text-[#4B5563]">
              Velammal Engineering College, Madurai, Tamil Nadu
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
              Focused on applied AI systems, full-stack web engineering,
              human-computer interaction, and shipping real hackathon products
              that solve regional and global problems.
            </p>
          </div>

          <div className="rounded-2xl border border-[#0E1117]/12 bg-white p-7">
            <h2 className="font-display text-2xl font-bold">
              Hackathons & Tracks
            </h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <div className="font-semibold text-[#0E1117]">
                  Scaler × Flow — Build for Bharat
                </div>
                <div className="text-[#4B5563]">
                  Built KuralKhata: bilingual Tamil & English voice-first shop
                  ledger for kirana stores.
                </div>
              </li>
              <li>
                <div className="font-semibold text-[#0E1117]">
                  Micro1 Eval Hackathon
                </div>
                <div className="text-[#4B5563]">
                  Built EvalAI: reproducible evaluation harness exposing model
                  reasoning failures.
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Customizing your 3D Avatar Note */}
        <div className="mt-10 rounded-2xl bg-[#0E1117] p-8 text-white">
          <h2 className="font-display text-2xl font-bold text-[#2CF5A4]">
            Want to see the 3D avatar up close?
          </h2>
          <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-white/75">
            Jump into the interactive 3D Playground to orbit around my model,
            trigger emotes, test Day / Dusk / Aurora lighting, and spin up the
            procedural Web Audio groove synthesizer.
          </p>
          <Link
            href="/playground"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#2CF5A4] px-5 py-2.5 text-xs font-bold text-[#0E1117] transition hover:scale-105"
          >
            Open Playground
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <FooterSection />
    </main>
  );
}
