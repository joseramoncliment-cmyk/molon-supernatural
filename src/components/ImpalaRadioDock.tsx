"use client";

import { useEffect, useState } from "react";
import { Disc3, Minimize2, Maximize2, Radio, X } from "lucide-react";

export const OPEN_IMPALA_RADIO_EVENT = "open-impala-radio";

type RadioState = "closed" | "open" | "minimized";
type TrackSource = "audio" | "video";

const TRACK_SOURCES: Record<TrackSource, { label: string; embedUrl: string }> = {
  audio: {
    label: "Audio Oficial",
    embedUrl: "https://www.youtube-nocookie.com/embed/2X_2IdybTV0?autoplay=1&rel=0",
  },
  video: {
    label: "Vídeo Oficial",
    embedUrl: "https://www.youtube-nocookie.com/embed/P5ZJui3aPoQ?autoplay=1&rel=0",
  },
};

export function ImpalaRadioDock() {
  const [state, setState] = useState<RadioState>("closed");
  const [source, setSource] = useState<TrackSource>("audio");

  useEffect(() => {
    const handleOpen = () => {
      setState("open");
    };
    window.addEventListener(OPEN_IMPALA_RADIO_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_IMPALA_RADIO_EVENT, handleOpen);
  }, []);

  if (state === "closed") {
    return (
      <div className="fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setState("open")}
          aria-label="Abrir Radio del Impala"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#171412]/95 hover:bg-[#221D19] border border-[#A88952]/55 hover:border-amber-400 text-[#F3ECE1] shadow-[0_8px_28px_rgba(0,0,0,0.65)] backdrop-blur-md text-xs font-typewriter tracking-wide cursor-pointer transition-all"
        >
          <Radio className="w-4 h-4 text-amber-400" />
          <span>♪ Radio Impala</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`fixed bottom-4 right-4 z-40 ${
        state === "open" ? "w-[calc(100vw-2rem)] max-w-sm" : "w-auto"
      }`}
    >
      {/* Keep iframe mounted when minimized so playback continues across routes */}
      <div
        className={
          state === "open"
            ? "journal-card rounded-2xl overflow-hidden border-[#A88952]/60 shadow-[0_18px_50px_rgba(0,0,0,0.75)]"
            : "w-px h-px opacity-0 pointer-events-none fixed bottom-0 right-0 overflow-hidden"
        }
        aria-hidden={state !== "open"}
      >
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-[#A88952]/25 bg-[#0D0C0B]/90">
          <div className="flex items-center gap-2 min-w-0">
            <Disc3 className="w-4 h-4 text-amber-400 animate-spin [animation-duration:7s] shrink-0" />
            <div className="min-w-0">
              <p className="font-display text-xs font-bold text-amber-400 truncate">
                Radio del Impala &apos;67
              </p>
              <p className="font-typewriter text-[10px] text-[#E8DCC4]/70 truncate">
                Kansas — Carry On Wayward Son
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setState("minimized")}
              title="Minimizar (seguir escuchando)"
              aria-label="Minimizar radio y seguir escuchando"
              className="p-1.5 rounded-md hover:bg-[#221D19] text-[#E8DCC4]/75 hover:text-amber-400 cursor-pointer transition-colors"
            >
              <Minimize2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setState("closed")}
              title="Cerrar y detener"
              aria-label="Cerrar radio y detener música"
              className="p-1.5 rounded-md hover:bg-red-950/80 text-[#E8DCC4]/75 hover:text-red-400 cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#171412] border-b border-[#A88952]/20">
          <div className="flex items-center gap-1.5">
            {(["audio", "video"] as TrackSource[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSource(key)}
                className={`px-2.5 py-1 rounded text-[10px] font-typewriter uppercase tracking-wider cursor-pointer transition-colors ${
                  source === key
                    ? "bg-[#D97706] text-[#0D0C0B] font-bold"
                    : "bg-[#0D0C0B] text-[#E8DCC4]/70 border border-[#A88952]/30 hover:border-amber-400"
                }`}
              >
                {TRACK_SOURCES[key].label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setState("minimized")}
            className="text-[10px] font-typewriter text-[#A88952] hover:text-amber-300 cursor-pointer transition-colors"
          >
            Minimizar
          </button>
        </div>

        <div className="aspect-video bg-black">
          <iframe
            key={source}
            src={TRACK_SOURCES[source].embedUrl}
            title="Kansas - Carry On Wayward Son"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>

        <p className="px-3.5 py-2 text-[10px] font-typewriter text-[#E8DCC4]/60 bg-[#0D0C0B]/90">
          Si un vídeo falla en tu región, cambia entre Audio Oficial y Vídeo Oficial.
        </p>
      </div>

      {state === "minimized" && (
        <div className="inline-flex items-center gap-2 pl-3 pr-1.5 py-1.5 rounded-full bg-[#171412]/95 border border-amber-500/60 shadow-[0_8px_28px_rgba(217,119,6,0.28)] backdrop-blur-md">
          <Disc3 className="w-4 h-4 text-amber-400 animate-spin [animation-duration:5s]" />
          <span className="font-typewriter text-xs text-amber-300">
            ♪ Sonando: Carry On
          </span>
          <button
            type="button"
            onClick={() => setState("open")}
            title="Expandir radio"
            aria-label="Expandir Radio del Impala"
            className="p-1.5 rounded-full hover:bg-[#221D19] text-[#E8DCC4]/80 hover:text-amber-400 cursor-pointer transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setState("closed")}
            title="Detener música"
            aria-label="Detener música"
            className="p-1.5 rounded-full hover:bg-red-950/80 text-[#E8DCC4]/80 hover:text-red-400 cursor-pointer transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
