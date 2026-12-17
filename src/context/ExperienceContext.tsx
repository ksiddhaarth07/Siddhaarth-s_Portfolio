"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AvatarEmote, Mood, PROFILE } from "@/data/profile";
import { soundEngine } from "@/lib/sound";

interface ExperienceContextValue {
  mood: Mood;
  setMood: (m: Mood) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  cursorActive: boolean;
  setCursor: (active: boolean, _label?: string | null) => void;
  scrollProgress: number;
  setScrollProgress: (p: number) => void;
  avatarEmote: AvatarEmote;
  triggerAvatarEmote: (emote: AvatarEmote, durationMs?: number) => void;
  quipIndex: number;
  cycleQuip: () => void;
  hoveredProjectIndex: number | null;
  setHoveredProjectIndex: (idx: number | null) => void;
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

function getMoodFromLocalTime(): Mood {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 16) return "day";
  if (hour >= 16 && hour < 20) return "dusk";
  return "aurora";
}

export function ExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mood, setMoodState] = useState<Mood>("day");

  // Initialize sky mood from visitor's local wall-clock time on mount
  // (Morning/Day 05:00-15:59 -> day, Evening/Sunset 16:00-19:59 -> dusk, Night 20:00-04:59 -> aurora)
  useEffect(() => {
    setMoodState(getMoodFromLocalTime());
  }, []);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [menuOpen, setMenuOpenState] = useState(false);
  const [cursorActive, setCursorActive] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [avatarEmote, setAvatarEmote] = useState<AvatarEmote>("coding");
  const [quipIndex, setQuipIndex] = useState(0);
  const [hoveredProjectIndex, setHoveredProjectIndex] = useState<number | null>(
    null
  );
  const [preloaderDone, setPreloaderDone] = useState(false);
  const emoteTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setMood = useCallback((next: Mood) => {
    setMoodState(next);
    soundEngine.playWhoosh();
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const setMenuOpen = useCallback((open: boolean) => {
    setMenuOpenState(open);
    soundEngine.playWhoosh();
  }, []);

  const setCursor = useCallback((active: boolean) => {
    setCursorActive(active);
  }, []);

  const triggerAvatarEmote = useCallback(
    (emote: AvatarEmote, durationMs?: number) => {
      if (emoteTimerRef.current) {
        clearTimeout(emoteTimerRef.current);
      }
      setAvatarEmote(emote);
      soundEngine.playChime();
      if (durationMs) {
        emoteTimerRef.current = setTimeout(() => {
          setAvatarEmote("coding");
        }, durationMs);
      }
    },
    []
  );

  const cycleQuip = useCallback(() => {
    setQuipIndex((prev) => (prev + 1) % PROFILE.hero.quips.length);
    triggerAvatarEmote("wave", 2400);
  }, [triggerAvatarEmote]);

  useEffect(() => {
    return () => {
      if (emoteTimerRef.current) clearTimeout(emoteTimerRef.current);
      soundEngine.stopGroove();
    };
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        mood,
        setMood,
        soundEnabled,
        toggleSound,
        menuOpen,
        setMenuOpen,
        cursorActive,
        setCursor,
        scrollProgress,
        setScrollProgress,
        avatarEmote,
        triggerAvatarEmote,
        quipIndex,
        cycleQuip,
        hoveredProjectIndex,
        setHoveredProjectIndex,
        preloaderDone,
        setPreloaderDone,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used inside ExperienceProvider");
  }
  return ctx;
}
