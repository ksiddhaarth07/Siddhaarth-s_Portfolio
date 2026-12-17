"use client";

import React, { useEffect, useRef } from "react";
import { Mood } from "@/data/profile";

export type AvatarStage = "fall" | "struggle" | "seated";

interface AnimatedAvatarCanvasProps {
  mood: Mood;
  stage: AvatarStage;
  isTyping: boolean;
  atmosphericFilter: string;
}

interface BurstPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

/**
 * 60fps 3-stage Canvas compositor for Siddhaarth:
 *   1. "fall"     -> dynamic wind-buffeted falling pose + 12 parallax speed-lines
 *   2. "struggle" -> radial impact cloud-puff burst + balance-recovery transition
 *   3. "seated"   -> calm seated typing cadence + natural eyelid blinks
 */
export function AnimatedAvatarCanvas({
  mood,
  stage,
  isTyping,
  atmosphericFilter,
}: AnimatedAvatarCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ mood, stage, isTyping });

  useEffect(() => {
    stateRef.current = { mood, stage, isTyping };
  }, [mood, stage, isTyping]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const fallImg = new Image();
    fallImg.src = "/assets/siddhaarth-falling-3d.png";
    const struggleImg = new Image();
    struggleImg.src = "/assets/siddhaarth-landing-3d.png";
    const seatedImg = new Image();
    seatedImg.src = "/assets/siddhaarth-seated-3d.png";

    const W = 580;
    const H = 1040;
    canvas.width = W;
    canvas.height = H;

    let fallW = stateRef.current.stage === "fall" ? 1 : 0;
    let struggleW = stateRef.current.stage === "struggle" ? 1 : 0;
    let seatedW = stateRef.current.stage === "seated" ? 1 : 0;
    let prevStage: AvatarStage = stateRef.current.stage;

    const burstPuffs: BurstPuff[] = [];

    const spawnImpactBurst = () => {
      for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.3;
        const speed = 4.5 + Math.random() * 6.5;
        burstPuffs.push({
          x: W * 0.5 + (Math.random() - 0.5) * 80,
          y: H * 0.88 + (Math.random() - 0.5) * 24,
          vx: Math.cos(angle) * speed * 1.45,
          vy: Math.sin(angle) * speed * 0.55 - 2.2,
          r: 22 + Math.random() * 26,
          alpha: 0.85,
        });
      }
    };

    let rafId = 0;
    let last = performance.now();

    const drawFall = (t: number, alpha: number) => {
      if (!fallImg.complete || fallImg.naturalWidth === 0 || alpha <= 0.01) return;
      const iw = fallImg.naturalWidth;
      const ih = fallImg.naturalHeight;
      const scale = Math.min((W * 0.96) / iw, (H * 0.84) / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (W - dw) * 0.5;
      const dy = H - dh - 44;

      ctx.save();
      ctx.globalAlpha = alpha;

      // 12 dynamic parallax rushing speed-lines streaking upward behind him
      const lines = [
        { x: 0.14, w: 2.2, spd: 820, len: 360 },
        { x: 0.21, w: 4.0, spd: 1050, len: 460 },
        { x: 0.28, w: 1.8, spd: 900, len: 320 },
        { x: 0.35, w: 3.4, spd: 1180, len: 490 },
        { x: 0.43, w: 2.4, spd: 960, len: 380 },
        { x: 0.50, w: 4.2, spd: 1240, len: 520 },
        { x: 0.58, w: 2.0, spd: 880, len: 340 },
        { x: 0.66, w: 3.8, spd: 1120, len: 470 },
        { x: 0.73, w: 2.2, spd: 940, len: 360 },
        { x: 0.80, w: 3.2, spd: 1080, len: 440 },
        { x: 0.87, w: 1.8, spd: 860, len: 310 },
        { x: 0.39, w: 1.6, spd: 1300, len: 420 },
      ];

      for (let i = 0; i < lines.length; i++) {
        const ln = lines[i];
        const lx = W * ln.x;
        const cycle = (t * ln.spd + i * 137) % (H + ln.len);
        const yBottom = H - cycle + ln.len * 0.5;
        const yTop = yBottom - ln.len;

        const grad = ctx.createLinearGradient(lx, yTop, lx, yBottom);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(0.5, "rgba(255,255,255,0.72)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = ln.w;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(lx, Math.max(0, yTop));
        ctx.lineTo(lx, Math.min(H * 0.88, yBottom));
        ctx.stroke();
      }

      // Gentle fluid wind-glide while descending
      const windShakeX = Math.sin(t * 11) * 2.4;
      const windTilt = Math.sin(t * 8.5) * 0.028;
      const windStretchY = 1.02 + Math.sin(t * 10) * 0.012;

      const cx = W * 0.5;
      const cy = dy + dh * 0.5;
      ctx.translate(cx + windShakeX, cy);
      ctx.rotate(windTilt);
      ctx.scale(0.985, windStretchY);
      ctx.drawImage(fallImg, -dw * 0.5, -dh * 0.5, dw, dh);

      ctx.restore();
    };

    const drawStruggle = (t: number, alpha: number) => {
      if (!struggleImg.complete || struggleImg.naturalWidth === 0 || alpha <= 0.01) return;
      const iw = struggleImg.naturalWidth;
      const ih = struggleImg.naturalHeight;
      const scale = Math.min((W * 0.92) / iw, (H * 0.94) / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (W - dw) * 0.5;
      const dy = H - dh - 8;

      // Graceful gentle balance sway while settling into the palm
      const wobbleRot = Math.sin(t * 7.5) * 0.022 * alpha;
      const pivotX = W * 0.5;
      const pivotY = H - 12;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(pivotX, pivotY);
      ctx.rotate(wobbleRot);
      ctx.drawImage(struggleImg, dx - pivotX, dy - pivotY, dw, dh);
      ctx.restore();
    };

    const drawSeatedAnimated = (t: number, typingOn: boolean, alpha: number) => {
      if (!seatedImg.complete || seatedImg.naturalWidth === 0 || alpha <= 0.01) return;

      const iw = seatedImg.naturalWidth;
      const ih = seatedImg.naturalHeight;
      const scale = Math.min((W * 0.9) / iw, (H * 0.94) / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (W - dw) * 0.5;
      const dy = H - dh - 8;

      const burst = typingOn ? (Math.sin(t * 2.1) > -0.45 ? 1 : 0.15) : 0;
      const headNod = typingOn ? Math.sin(t * 5.2) * 2.5 * burst : Math.sin(t * 1.6) * 1.3;
      const headTilt = typingOn ? Math.sin(t * 3.1) * 0.014 * burst : 0;
      const torsoBreath = Math.sin(t * 2.4) * 2.1;
      const handTapL = typingOn ? Math.sin(t * 22) * 2.6 * burst : 0;
      const handTapR = typingOn ? Math.cos(t * 24) * 2.6 * burst : 0;

      ctx.save();
      ctx.globalAlpha = alpha;

      const splitLowerY = Math.floor(ih * 0.54);
      ctx.drawImage(
        seatedImg,
        0,
        splitLowerY,
        iw,
        ih - splitLowerY,
        dx,
        dy + splitLowerY * scale,
        dw,
        dh - splitLowerY * scale
      );

      const splitTorsoTop = Math.floor(ih * 0.23);
      const splitTorsoBot = Math.floor(ih * 0.56);
      ctx.save();
      ctx.translate(0, torsoBreath + (handTapL + handTapR) * 0.22);
      ctx.drawImage(
        seatedImg,
        0,
        splitTorsoTop,
        iw,
        splitTorsoBot - splitTorsoTop,
        dx,
        dy + splitTorsoTop * scale,
        dw,
        (splitTorsoBot - splitTorsoTop) * scale
      );

      if (typingOn && burst > 0.3) {
        const hx = Math.floor(iw * 0.36);
        const hy = Math.floor(ih * 0.47);
        const hw = Math.floor(iw * 0.24);
        const hh = Math.floor(ih * 0.075);
        ctx.drawImage(
          seatedImg,
          hx,
          hy,
          hw,
          hh,
          dx + hx * scale + handTapR * 0.32,
          dy + hy * scale + handTapL * 0.78,
          hw * scale,
          hh * scale
        );
      }
      ctx.restore();

      const splitHeadBot = Math.floor(ih * 0.255);
      const pivotX = dx + dw * 0.42;
      const pivotY = dy + splitHeadBot * scale;
      ctx.save();
      ctx.translate(pivotX, pivotY + torsoBreath * 0.7 + headNod);
      ctx.rotate(headTilt);
      ctx.drawImage(
        seatedImg,
        0,
        0,
        iw,
        splitHeadBot,
        dx - pivotX,
        dy - pivotY,
        dw,
        splitHeadBot * scale
      );

      const blinkCycle = t % 3.8;
      if (blinkCycle > 3.66 && blinkCycle < 3.78) {
        ctx.fillStyle = "rgba(182, 126, 92, 0.92)";
        ctx.beginPath();
        ctx.ellipse(dx - pivotX + dw * 0.39, dy - pivotY + dh * 0.141, dw * 0.036, dh * 0.008, 0.08, 0, Math.PI * 2);
        ctx.ellipse(dx - pivotX + dw * 0.485, dy - pivotY + dh * 0.145, dw * 0.032, dh * 0.008, 0.08, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.restore();
    };

    const drawImpactPuffs = (dtSec: number) => {
      for (let i = burstPuffs.length - 1; i >= 0; i--) {
        const p = burstPuffs[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.r += 1.4;
        p.alpha -= dtSec * 1.65;
        if (p.alpha <= 0.01) {
          burstPuffs.splice(i, 1);
          continue;
        }
        const g = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
        g.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      const dtSec = Math.min((now - last) / 1000, 0.05);
      const dt = dtSec * 60;
      last = now;
      const t = now * 0.001;
      const { stage: currStage, isTyping: typing } = stateRef.current;

      // Trigger radial cloud-puff impact burst the instant fall hits struggle!
      if (prevStage === "fall" && currStage === "struggle") {
        spawnImpactBurst();
      }
      prevStage = currStage;

      const speed = 0.14 * dt;
      fallW += ((currStage === "fall" ? 1 : 0) - fallW) * speed;
      struggleW += ((currStage === "struggle" ? 1 : 0) - struggleW) * speed;
      seatedW += ((currStage === "seated" ? 1 : 0) - seatedW) * speed;

      ctx.clearRect(0, 0, W, H);
      drawImpactPuffs(dtSec);
      drawFall(t, fallW);
      drawStruggle(t, struggleW);
      drawSeatedAnimated(t, typing, seatedW);

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Animated 3D character of Siddhaarth falling from the sky, catching balance, and typing on the mossy hand"
      className="h-auto w-full drop-shadow-[0_18px_24px_rgba(0,0,0,0.28)] transition-[filter] duration-1000"
      style={{ filter: atmosphericFilter }}
    />
  );
}
