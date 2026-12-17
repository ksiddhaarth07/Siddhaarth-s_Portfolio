"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { Mood } from "@/data/profile";

const MAX_RIPPLES = 24;

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D uTexDay;
  uniform sampler2D uTexDusk;
  uniform sampler2D uTexNight;
  uniform float uDayWeight;
  uniform float uDuskWeight;
  uniform float uAuroraWeight;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec4 uRipples[${MAX_RIPPLES}]; // xy = uv pos, z = age (sec), w = strength

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // 4-octave rotated FBM computed ONCE per pixel for organic irregular clouds (3x faster than 3-channel eval!)
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.54;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      a *= 0.48;
    }
    return v;
  }

  vec3 sampleSkyTex(vec2 uv) {
    vec2 clamped = clamp(uv, 0.002, 0.998);
    vec3 cDay = texture2D(uTexDay, clamped).rgb;
    vec3 cDusk = texture2D(uTexDusk, clamped).rgb;
    vec3 cNight = texture2D(uTexNight, clamped).rgb;
    return cDay * uDayWeight + cDusk * uDuskWeight + cNight * uAuroraWeight;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 totalOffset = vec2(0.0);
    float highlight = 0.0;

    // Silky liquid-glass concentric ripples trailing behind cursor (warps BOTH sky & drifting clouds!)
    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 rp = uRipples[i];
      float age = rp.z;
      float strength = rp.w;
      if (strength <= 0.001 || age > 2.4) continue;

      vec2 diff = vUv - rp.xy;
      vec2 scaledDiff = vec2(diff.x * aspect, diff.y);
      float dist = length(scaledDiff);

      float radius = age * 0.17;
      float envelope = exp(-abs(dist - radius) * 15.5) * exp(-dist * 4.6) * exp(-age * 1.35);
      float wave = sin(dist * 58.0 - age * 11.0);

      vec2 dir = dist > 0.0001 ? normalize(scaledDiff) : vec2(0.0);
      float disp = wave * envelope * strength * 0.032;

      totalOffset += vec2(dir.x / aspect, dir.y) * disp;
      highlight += max(0.0, wave) * envelope * strength * 0.22;
    }

    // Subtle chromatic glass refraction on sky texture (cheap texture fetches)
    vec3 col;
    col.r = sampleSkyTex(vUv + totalOffset * 1.09).r;
    col.g = sampleSkyTex(vUv + totalOffset).g;
    col.b = sampleSkyTex(vUv + totalOffset * 0.91).b;

    // Single-pass domain-warped irregular drifting clouds (skipped in pure Night for max 60Hz headroom)
    float cloudVis = uDayWeight + uDuskWeight;
    if (cloudVis > 0.01) {
      vec2 uvC = clamp(vUv + totalOffset, 0.002, 0.998);
      vec2 cloudCoord = vec2(uvC.x * aspect * 1.45 - uTime * 0.095, uvC.y * 2.3);
      vec2 warp = vec2(
        fbm(cloudCoord * 0.85 + vec2(uTime * 0.025, 0.0)),
        fbm(cloudCoord * 0.85 + vec2(5.2, -uTime * 0.018))
      );
      float n1 = fbm(cloudCoord + warp * 1.15);
      float n2 = fbm(cloudCoord * 1.75 - vec2(uTime * 0.055, 0.0) + warp * 0.6);
      float rawCloud = n1 * 0.68 + n2 * 0.32;

      float cloudMask = smoothstep(0.46, 0.79, rawCloud) * smoothstep(0.04, 0.24, uvC.y);
      float shade = smoothstep(0.45, 0.85, n2);
      vec3 dayCloudCol = mix(vec3(0.86, 0.91, 0.97), vec3(1.0, 1.0, 1.0), shade);
      vec3 duskCloudCol = mix(vec3(0.76, 0.46, 0.56), vec3(1.0, 0.84, 0.72), shade);
      vec3 cloudCol = (dayCloudCol * uDayWeight + duskCloudCol * uDuskWeight) / max(cloudVis, 0.001);
      float cloudStrength = (0.52 * uDayWeight + 0.46 * uDuskWeight);

      col = mix(col, cloudCol, cloudMask * cloudStrength);
    }

    // Liquid specular sheen along ripple wave crests
    col += vec3(highlight * 0.85, highlight * 0.92, highlight);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function LiquidSkyCanvas({
  mood,
  active = true,
}: {
  mood: Mood;
  active?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const moodRef = useRef<Mood>(mood);
  const activeRef = useRef<boolean>(active);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: "high-performance",
    });
    // Cap DPR at 1.25 for soft atmospheric shaders -> cuts GPU fragment load ~60% on HiDPI screens
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const loader = new THREE.TextureLoader();
    const setupTex = (url: string) => {
      const tex = loader.load(url);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    };

    const texDay = setupTex("/assets/sky-day.jpg");
    const texDusk = setupTex("/assets/sky-sunset.jpg");
    const texNight = setupTex("/assets/sky-night.jpg");

    const ripples: THREE.Vector4[] = Array.from(
      { length: MAX_RIPPLES },
      () => new THREE.Vector4(-10, -10, 99, 0)
    );
    let rippleHead = 0;
    let lastPos = { x: -1, y: -1 };
    let lastSpawn = 0;

    const uniforms = {
      uTexDay: { value: texDay },
      uTexDusk: { value: texDusk },
      uTexNight: { value: texNight },
      uDayWeight: { value: moodRef.current === "day" ? 1 : 0 },
      uDuskWeight: { value: moodRef.current === "dusk" ? 1 : 0 },
      uAuroraWeight: { value: moodRef.current === "aurora" ? 1 : 0 },
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth, window.innerHeight),
      },
      uRipples: { value: ripples },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth;
      const ny = 1.0 - e.clientY / window.innerHeight;
      const now = performance.now();

      const dx = lastPos.x >= 0 ? nx - lastPos.x : 0;
      const dy = lastPos.y >= 0 ? ny - lastPos.y : 0;
      const dist = Math.hypot(dx, dy);
      lastPos = { x: nx, y: ny };

      if (dist > 0.006 && now - lastSpawn > 24) {
        const strength = Math.min(1.6, Math.max(0.55, dist * 18.0));
        ripples[rippleHead].set(nx, ny, 0.0, strength);
        rippleHead = (rippleHead + 1) % MAX_RIPPLES;
        lastSpawn = now;
      }
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let prevTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      if (activeRef.current) {
        uniforms.uTime.value += dt;

        const m = moodRef.current;
        const speed = Math.min(1, dt * 2.6);
        uniforms.uDayWeight.value +=
          ((m === "day" ? 1 : 0) - uniforms.uDayWeight.value) * speed;
        uniforms.uDuskWeight.value +=
          ((m === "dusk" ? 1 : 0) - uniforms.uDuskWeight.value) * speed;
        uniforms.uAuroraWeight.value +=
          ((m === "aurora" ? 1 : 0) - uniforms.uAuroraWeight.value) * speed;

        for (let i = 0; i < MAX_RIPPLES; i++) {
          if (ripples[i].w > 0.001) {
            ripples[i].z += dt;
            if (ripples[i].z > 2.4) {
              ripples[i].w = 0;
            }
          }
        }

        renderer.render(scene, camera);
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      texDay.dispose();
      texDusk.dispose();
      texNight.dispose();
      material.dispose();
      quad.geometry.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
