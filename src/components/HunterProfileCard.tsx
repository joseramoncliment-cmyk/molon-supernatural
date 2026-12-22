"use client";

import { useSyncExternalStore } from "react";
import { Award, Flame, Skull, Trophy } from "lucide-react";
import {
  getHunterProfileSnapshot,
  getHunterRank,
  getServerHunterProfileSnapshot,
  subscribeHunterProfile,
} from "@/lib/hunter-storage";

export function HunterProfileCard() {
  const profile = useSyncExternalStore(
    subscribeHunterProfile,
    getHunterProfileSnapshot,
    getServerHunterProfileSnapshot,
  );

  const rank = getHunterRank(profile.points);
  const progress =
    rank.nextMinPoints === null
      ? 100
      : Math.min(
          100,
          Math.round(
            ((profile.points - rank.minPoints) /
              (rank.nextMinPoints - rank.minPoints)) *
              100,
          ),
        );

  return (
    <section className="journal-card rounded-xl p-5 sm:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A88952] font-semibold">
            <Award className="w-4 h-4 text-[#D97706]" />
            <span>Ficha del Cazador</span>
          </div>
          <h2 className="font-display text-2xl text-[#F3ECE1] font-bold">
            {rank.name}
          </h2>
          <p className="text-sm text-[#E8DCC4]/75 font-typewriter">
            {rank.tagline}
          </p>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div className="text-right">
            <div className="text-3xl font-display font-bold text-amber-400">
              {profile.points}
            </div>
            <div className="text-xs uppercase tracking-wider text-[#E8DCC4]/60">
              Puntos de Caza
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex justify-between text-xs text-[#E8DCC4]/70 mb-1.5 font-typewriter">
          <span>Progreso al siguiente rango</span>
          <span>
            {rank.nextMinPoints === null
              ? "Rango máximo alcanzado"
              : `${profile.points} / ${rank.nextMinPoints} pts`}
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-[#0D0C0B] border border-[#A88952]/30 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#991B1B] via-[#D97706] to-amber-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 pt-4 border-t border-[#A88952]/20">
        <div className="flex items-center gap-2.5">
          <Flame className="w-4 h-4 text-amber-500 shrink-0" />
          <div>
            <div className="text-sm font-bold text-[#F3ECE1]">
              {profile.bestMaleteroStreak}
            </div>
            <div className="text-[11px] text-[#E8DCC4]/60">Mejor racha</div>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Trophy className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <div>
            <div className="text-sm font-bold text-[#F3ECE1]">
              {profile.bestTriviaScore}
            </div>
            <div className="text-[11px] text-[#E8DCC4]/60">Récord Trivial</div>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Skull className="w-4 h-4 text-red-500 shrink-0" />
          <div>
            <div className="text-sm font-bold text-[#F3ECE1]">
              {profile.dealsWon} / {profile.dealsLost}
            </div>
            <div className="text-[11px] text-[#E8DCC4]/60">Pactos G/P</div>
          </div>
        </div>
      </div>
    </section>
  );
}
