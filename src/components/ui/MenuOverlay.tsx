"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";
import { PROFILE } from "@/data/profile";
import { soundEngine } from "@/lib/sound";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function MenuOverlay() {
  const pathname = usePathname();
  const { menuOpen, setMenuOpen, setCursor } = useExperience();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      soundEngine.playChime();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.social.email;
    }
  };

  return (
    <AnimatePresence>
      {menuOpen && (
        <>
          {/* Click-outside backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-[#060D1C]/45 backdrop-blur-sm"
          />

          {/* Floating Architectural Menu Card */}
          <motion.div
            id="site-menu-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-4 top-20 z-50 w-[min(92vw,390px)] rounded-2xl border border-[#0E1117]/10 bg-white p-6 text-[#0E1117] shadow-2xl sm:right-9 sm:top-22"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#0E1117]/10 pb-3">
              <span className="font-display text-sm font-bold">
                {PROFILE.name}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Available
              </span>
            </div>

            <nav aria-label="Primary navigation" className="flex flex-col">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        soundEngine.playClick();
                        setMenuOpen(false);
                      }}
                      onMouseEnter={() => {
                        soundEngine.playHover();
                        setCursor(true);
                      }}
                      onMouseLeave={() => setCursor(false)}
                      className={`group flex items-center justify-between border-b border-[#0E1117]/8 py-3.5 font-display text-2xl font-bold tracking-tight transition-colors ${
                        isActive
                          ? "text-[#0E1117]/40 line-through decoration-2"
                          : "text-[#0E1117] hover:text-[#2563EB]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {!isActive && (
                        <ArrowUpRight className="h-5 w-5 opacity-30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Direct Email Copy */}
            <div className="mt-5 flex items-center justify-between rounded-xl bg-[#F6F7F9] px-3.5 py-2.5">
              <a
                href={PROFILE.social.email}
                className="text-sm font-medium text-[#0E1117] underline decoration-[#0E1117]/30 underline-offset-4 hover:decoration-[#2563EB]"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-[#0E1117] shadow-xs transition hover:bg-[#0E1117] hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Social Row */}
            <div className="mt-4 flex items-center justify-between text-xs font-medium text-[#4B5563]">
              <div className="flex items-center gap-4">
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#0E1117]"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#0E1117]"
                >
                  GitHub
                </a>
              </div>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-[#0E1117] hover:text-[#2563EB]"
              >
                Say hi
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
