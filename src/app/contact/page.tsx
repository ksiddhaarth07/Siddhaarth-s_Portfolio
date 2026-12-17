"use client";

import React, { useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { soundEngine } from "@/lib/sound";
import { FooterSection } from "@/components/sections/FooterSection";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Full-Stack / AI Project");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playChime();
    setSubmitted(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      soundEngine.playClick();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.social.email;
    }
  };

  return (
    <main className="min-h-screen bg-drafting pt-28 text-[#0E1117]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 pb-16 sm:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-6xl">
            Say hi.
          </h1>
          <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-[#4B5563]">
            Looking to collaborate on an AI product, voice-first app, hackathon
            team, or full-stack role? Send a note directly.
          </p>

          <div className="mt-8 space-y-4 rounded-2xl border border-[#0E1117]/12 bg-white p-6">
            <div>
              <div className="text-xs text-[#4B5563]">Direct email</div>
              <div className="mt-1 flex items-center justify-between gap-2">
                <a
                  href={PROFILE.social.email}
                  className="font-medium underline underline-offset-4"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F6F7F9] px-2.5 py-1 text-xs font-medium hover:bg-[#0E1117] hover:text-white"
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
            </div>

            <div className="border-t border-[#0E1117]/10 pt-4">
              <div className="text-xs text-[#4B5563]">Profiles</div>
              <div className="mt-2 flex gap-4 text-sm font-semibold">
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#2563EB]"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#2563EB]"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#0E1117]/12 bg-white p-7 shadow-sm sm:p-10">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold">
                  Message ready to send
                </h2>
                <p className="mt-2 text-sm text-[#4B5563]">
                  Thanks, {name || "friend"}! Connect this form to Formspree /
                  Resend or email{" "}
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      topic
                    )}&body=${encodeURIComponent(message)}`}
                    className="font-semibold text-[#2563EB] underline"
                  >
                    {PROFILE.email}
                  </a>{" "}
                  directly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="mt-6 rounded-full bg-[#0E1117] px-5 py-2 text-xs font-semibold text-white"
                >
                  Write another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-medium">
                    Your name
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1.5 w-full rounded-xl border border-[#0E1117]/15 bg-[#F6F7F9] px-4 py-3 text-sm outline-none focus:border-[#2563EB] focus:bg-white"
                    />
                  </label>
                  <label className="block text-sm font-medium">
                    Email
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-1.5 w-full rounded-xl border border-[#0E1117]/15 bg-[#F6F7F9] px-4 py-3 text-sm outline-none focus:border-[#2563EB] focus:bg-white"
                    />
                  </label>
                </div>

                <label className="block text-sm font-medium">
                  Topic
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0E1117]/15 bg-[#F6F7F9] px-4 py-3 text-sm outline-none focus:border-[#2563EB] focus:bg-white"
                  >
                    <option>Full-Stack / AI Project</option>
                    <option>Internship / Engineering Role</option>
                    <option>Hackathon Collaboration</option>
                    <option>Just saying hello</option>
                  </select>
                </label>

                <label className="block text-sm font-medium">
                  Message
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me what you're building..."
                    className="mt-1.5 w-full rounded-xl border border-[#0E1117]/15 bg-[#F6F7F9] px-4 py-3 text-sm outline-none focus:border-[#2563EB] focus:bg-white"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0E1117] px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-[#2563EB]"
                >
                  Send message
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <FooterSection />
    </main>
  );
}
