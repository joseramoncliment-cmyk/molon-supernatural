"use client";

import { useEffect, useRef, useState } from "react";
import { ImpalaSunsetArt } from "@/components/ImpalaSunsetArt";
import { SigilArt } from "@/components/SigilArt";
import { playRoadRiff } from "@/lib/hunter-audio";

const INTRO_STORAGE_KEY = "molon-supernatural:intro-seen";
export const REPLAY_INTRO_EVENT = "replay-road-so-far";

export function RoadSoFarIntro() {
  const [visible, setVisible] = useState(false);
  const autoCloseRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = (withRiff = false) => {
    if (withRiff) {
      playRoadRiff();
    }
    if (autoCloseRef.current) {
      clearTimeout(autoCloseRef.current);
      autoCloseRef.current = null;
    }
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  useEffect(() => {
    const startIntro = () => {
      if (autoCloseRef.current) {
        clearTimeout(autoCloseRef.current);
      }
      setVisible(true);
      autoCloseRef.current = setTimeout(() => {
        try {
          window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
        } catch {
          // Ignore storage errors
        }
        setVisible(false);
      }, 4700);
    };

    // Schedule initial sessionStorage check asynchronously to satisfy react-hooks/set-state-in-effect
    const initTimer = setTimeout(() => {
      let seen = false;
      try {
        seen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
      } catch {
        seen = false;
      }
      if (!seen) {
        startIntro();
      }
    }, 0);

    const handleReplay = () => startIntro();
    window.addEventListener(REPLAY_INTRO_EVENT, handleReplay);

    return () => {
      clearTimeout(initTimer);
      if (autoCloseRef.current) {
        clearTimeout(autoCloseRef.current);
      }
      window.removeEventListener(REPLAY_INTRO_EVENT, handleReplay);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Intro El camino hasta aquí"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090807] px-4 py-8 overflow-hidden"
    >
      {/* Ambient sunset glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_55%,rgba(217,119,6,0.18),rgba(153,27,27,0.12)_45%,transparent_75%)]" />

      {/* Four Protective Corner Sigils */}
      <div className="pointer-events-none absolute top-5 left-5 text-amber-500/50 animate-sigil-pulse">
        <SigilArt id="anti-posesion" className="w-10 h-10 sm:w-14 sm:h-14" />
      </div>
      <div className="pointer-events-none absolute top-5 right-5 text-red-500/45 animate-sigil-pulse">
        <SigilArt id="trampa-diablo" className="w-10 h-10 sm:w-14 sm:h-14" />
      </div>
      <div className="pointer-events-none absolute bottom-5 left-5 text-[#A88952]/50 animate-sigil-pulse">
        <SigilArt id="hombres-de-letras" className="w-10 h-10 sm:w-14 sm:h-14" />
      </div>
      <div className="pointer-events-none absolute bottom-5 right-5 text-[#38BDF8]/45 animate-sigil-pulse">
        <SigilArt id="destierro-angelical" className="w-10 h-10 sm:w-14 sm:h-14" />
      </div>

      <div className="relative w-full max-w-3xl text-center space-y-5">
        <p className="font-typewriter text-xs sm:text-sm tracking-[0.35em] uppercase text-[#A88952] animate-intro-fade-up">
          Kansas · 1967 — 2026
        </p>

        <h2
          className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-[0.14em] text-[#F3ECE1] uppercase drop-shadow-[0_0_24px_rgba(217,119,6,0.45)] animate-intro-fade-up"
          style={{ animationDelay: "120ms" }}
        >
          El camino hasta aquí...
        </h2>

        <div
          className="rounded-xl overflow-hidden border border-[#A88952]/45 shadow-[0_0_50px_rgba(217,119,6,0.22)] animate-intro-fade-up"
          style={{ animationDelay: "260ms" }}
        >
          <ImpalaSunsetArt />
        </div>

        <div
          className="space-y-1.5 animate-intro-fade-up"
          style={{ animationDelay: "460ms" }}
        >
          <p className="font-display text-lg sm:text-2xl font-bold tracking-[0.2em] text-amber-400">
            CARRY ON, WAYWARD SON
          </p>
          <p className="font-typewriter text-xs sm:text-sm text-[#E8DCC4]/80 italic">
            «Sigue adelante, hijo descarriado»
          </p>
          <p className="font-typewriter text-xs sm:text-sm text-[#E8DCC4]/90 pt-1">
            Salvar personas, cazar monstruos, el negocio familiar.
          </p>
        </div>

        <div className="pt-2 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => dismiss(true)}
            className="px-6 py-2.5 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-sm tracking-wide cursor-pointer transition-colors shadow-lg shadow-amber-900/40"
          >
            Entrar al Búnker
          </button>
          <button
            type="button"
            onClick={() => dismiss(false)}
            className="px-4 py-2.5 rounded-lg bg-[#171412]/90 hover:bg-[#221D19] text-[#E8DCC4]/80 border border-[#A88952]/35 text-xs font-typewriter cursor-pointer transition-colors"
          >
            Saltar intro →
          </button>
        </div>
      </div>
    </div>
  );
}
