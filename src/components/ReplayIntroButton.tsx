"use client";

import { Play } from "lucide-react";
import { REPLAY_INTRO_EVENT } from "@/components/RoadSoFarIntro";

export function ReplayIntroButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(REPLAY_INTRO_EVENT))}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0D0C0B]/80 hover:bg-[#221D19] border border-[#A88952]/40 hover:border-amber-400 text-[#E8DCC4] hover:text-amber-300 text-xs font-typewriter transition-colors cursor-pointer shrink-0"
    >
      <Play className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
      Ver «El camino hasta aquí»
    </button>
  );
}
