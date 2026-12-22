"use client";

import { Volume2 } from "lucide-react";
import { OPEN_IMPALA_RADIO_EVENT } from "@/components/ImpalaRadioDock";

export function PlayCarryOnButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_IMPALA_RADIO_EVENT))}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-xs font-typewriter transition-colors cursor-pointer shrink-0 shadow-md shadow-amber-900/30"
    >
      <Volume2 className="w-3.5 h-3.5" />
      Poner «Carry On»
    </button>
  );
}
