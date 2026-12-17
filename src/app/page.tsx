"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import { SkyStageSection } from "@/components/sections/SkyStageSection";
import { GlobalTimedSkyBackdrop } from "@/components/ui/GlobalTimedSkyBackdrop";
import { DeskSection } from "@/components/sections/DeskSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { LaptopPortalSection } from "@/components/sections/LaptopPortalSection";
import { WallOfHonorsSection } from "@/components/sections/WallOfHonorsSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-transparent">
      <GlobalTimedSkyBackdrop />
      <div className="relative z-10">
        <SkyStageSection />
        <DeskSection />
        <SelectedWorkSection />
        <LaptopPortalSection />
        <WallOfHonorsSection />
        <FooterSection />
      </div>
    </main>
  );
}
