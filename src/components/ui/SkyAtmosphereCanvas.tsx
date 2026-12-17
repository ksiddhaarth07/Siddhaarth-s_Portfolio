"use client";

import React, { useEffect, useRef } from "react";
import { Mood } from "@/data/profile";

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  delay: number;
  hue: string;
}

/**
 * Renders crisp twinkling stars and glowing shooting comets in NIGHT (aurora) mode.
 * (Irregular drifting clouds for Day & Sunset now live inside LiquidSkyCanvas.tsx
 * so the WebGL liquid-ripple cursor shader distorts them together!)
 */
export function SkyAtmosphereCanvas({
  mood,
  active = true,
}: {
  mood: Mood;
  active?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const moodRef = useRef<Mood>(mood);
  const activeRef = useRef<boolean>(active);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const stars: Star[] = Array.from({ length: 120 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.78,
      radius: 0.65 + Math.random() * 1.55,
      baseAlpha: 0.35 + Math.random() * 0.6,
      twinkleSpeed: 1.2 + Math.random() * 2.6,
      phase: Math.random() * Math.PI * 2,
    }));

    let cometSequenceIdx = 0;

    const spawnComet = (initialDelay = 0): Comet => {
      // Alternate clean sequential trajectories across the night sky
      const startFromLeft = cometSequenceIdx % 2 === 0;
      cometSequenceIdx += 1;

      const startX = startFromLeft
        ? width * (0.08 + Math.random() * 0.42)
        : width * (0.52 + Math.random() * 0.4);
      const startY = height * (0.04 + Math.random() * 0.28);
      const speed = 8.5 + Math.random() * 4.2;
      const angle = startFromLeft
        ? 0.26 + Math.random() * 0.2
        : Math.PI - (0.26 + Math.random() * 0.2);
      const hues = ["160, 255, 220", "210, 240, 255", "255, 245, 210"];
      return {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 115 + Math.random() * 85,
        life: 0,
        maxLife: 46 + Math.random() * 34,
        delay: initialDelay,
        hue: hues[cometSequenceIdx % hues.length],
      };
    };

    // Single sequential comet queue: one comet streaks cleanly, pauses briefly, then launches the next
    let activeComet: Comet = spawnComet(18);

    let nightAlpha = moodRef.current === "aurora" ? 1 : 0;
    let wasCleared = true;
    let rafId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.666, 2.5);
      lastTime = now;

      if (!activeRef.current) {
        rafId = requestAnimationFrame(render);
        return;
      }

      const t = now * 0.001;
      const targetNight = moodRef.current === "aurora" ? 1 : 0;
      nightAlpha += (targetNight - nightAlpha) * 0.05 * dt;

      if (nightAlpha <= 0.01) {
        if (!wasCleared) {
          ctx.clearRect(0, 0, width, height);
          wasCleared = true;
        }
        rafId = requestAnimationFrame(render);
        return;
      }

      wasCleared = false;
      ctx.clearRect(0, 0, width, height);

      if (nightAlpha > 0.01) {
        for (const s of stars) {
          const twinkle = prefersReduced
            ? 1
            : 0.45 + 0.55 * Math.sin(t * s.twinkleSpeed + s.phase);
          const alpha = s.baseAlpha * twinkle * nightAlpha;
          ctx.fillStyle = `rgba(240, 248, 255, ${alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        if (!prefersReduced) {
          const cm = activeComet;
          if (cm.delay > 0) {
            cm.delay -= dt;
          } else {
            cm.x += cm.vx * dt;
            cm.y += cm.vy * dt;
            cm.life += dt;

            const progress = cm.life / cm.maxLife;
            const envelope =
              progress < 0.2
                ? progress / 0.2
                : progress > 0.7
                ? Math.max(0, (1 - progress) / 0.3)
                : 1;
            const alpha = envelope * nightAlpha * 0.94;

            const speedMag = Math.hypot(cm.vx, cm.vy) || 1;
            const tailX = cm.x - (cm.vx / speedMag) * cm.length;
            const tailY = cm.y - (cm.vy / speedMag) * cm.length;

            const grad = ctx.createLinearGradient(cm.x, cm.y, tailX, tailY);
            grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
            grad.addColorStop(0.28, `rgba(${cm.hue}, ${alpha * 0.78})`);
            grad.addColorStop(1, `rgba(${cm.hue}, 0)`);

            ctx.strokeStyle = grad;
            ctx.lineWidth = 2.2;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(cm.x, cm.y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();

            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.beginPath();
            ctx.arc(cm.x, cm.y, 2.3, 0, Math.PI * 2);
            ctx.fill();

            if (
              cm.life >= cm.maxLife ||
              cm.x < -200 ||
              cm.x > width + 200 ||
              cm.y > height + 200
            ) {
              // Brief pause (0.7s - 1.35s at 60fps) before launching the next comet in sequence
              activeComet = spawnComet(42 + Math.floor(Math.random() * 40));
            }
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}
