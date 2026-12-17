"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Section 3 Developer Workspace Card:
 * - Cohesive 3D CGI studio render of Siddhaarth seated properly in a black-and-yellow
 *   ergonomic gaming chair at a full-height oak desk with black steel legs
 * - Hands actively typing on the silver laptop ON the wooden desk (pixel-locked 2-frame
 *   typing cadence with natural keystroke bursts & brief thinking pauses)
 * - Stationary black </> ceramic coffee mug on the table with continuous rising hot vapours
 * - Subtle warm lamp glow pulse, all GPU-composited at locked 60Hz
 */
export function AnimatedDeskWorkspace() {
  const [frame, setFrame] = useState<0 | 1>(0);

  // Natural variable typing cadence: rhythmic keystroke bursts + brief reading pause
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const cadenceMs = [240, 190, 260, 210, 320, 180, 230, 820];
    let step = 0;

    const tick = () => {
      setFrame((prev) => (prev === 0 ? 1 : 0));
      const delay = cadenceMs[step % cadenceMs.length];
      step += 1;
      timeoutId = setTimeout(tick, delay);
    };

    timeoutId = setTimeout(tick, 320);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#0E1117]/10 bg-white p-3 shadow-[0_14px_38px_rgba(14,17,23,0.05)] sm:p-4">
      <div className="relative mx-auto aspect-[4/3] w-full max-w-[460px] select-none overflow-hidden rounded-2xl bg-white">
        {/* Base Pixel-Locked Frame 1 */}
        <img
          src="/assets/siddhaarth-desk-coding-1.jpg"
          alt="Siddhaarth seated in his ergonomic gaming chair typing on his laptop at his wooden desk"
          draggable={false}
          className="block h-full w-full object-contain"
        />

        {/* Pixel-Locked Typing Keyframe 2 (GPU opacity cross-dissolve for crisp 60Hz finger motion) */}
        <img
          src="/assets/siddhaarth-desk-coding-2.jpg"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-150 ease-out will-change-[opacity]"
          style={{ opacity: frame === 1 ? 1 : 0 }}
        />

        {/* Subtle Warm Desk Lamp Ambient Glow Pulse */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.16, 0.28, 0.16] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-[61%] top-[23%] h-[28%] w-[24%] rounded-full will-change-[opacity]"
          style={{
            background:
              "radial-gradient(ellipse at 55% 20%, rgba(253, 224, 71, 0.42) 0%, rgba(253, 224, 71, 0.1) 55%, transparent 80%)",
          }}
        />

        {/* Continuous Rising Hot Coffee Vapours Directly Above the </> Ceramic Mug */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[69.3%] top-[41.5%] flex -translate-x-1/2 -translate-y-full items-end gap-1.5"
        >
          {[
            { delay: 0, drift: 3, height: 22 },
            { delay: 0.65, drift: -3.5, height: 26 },
            { delay: 1.3, drift: 2.5, height: 20 },
          ].map((wisp, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 4, scaleY: 0.7 }}
              animate={{
                opacity: [0, 0.62, 0.35, 0],
                y: [4, -8, -20, -32],
                x: [0, wisp.drift, -wisp.drift * 0.6, wisp.drift * 0.4],
                scaleY: [0.7, 1.05, 1.2, 0.9],
              }}
              transition={{
                duration: 2.4,
                delay: wisp.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
              style={{ height: wisp.height }}
              className="block w-[2.5px] rounded-full bg-[#94A3B8]/80 blur-[1px] will-change-transform"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
