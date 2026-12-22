"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Eye,
  RotateCcw,
  Sparkles,
  Trophy,
} from "lucide-react";
import { SigilArt } from "@/components/SigilArt";
import { SIGILS } from "@/data/sigils";
import type { Sigil } from "@/data/types";
import {
  playTriviaCorrect,
  playTriviaWrong,
  playTrunkOpen,
} from "@/lib/hunter-audio";
import { updateHunterProfile } from "@/lib/hunter-storage";

type GamePhase = "setup" | "playing" | "summary";

interface GrimorioRound {
  target: Sigil;
  options: Sigil[];
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildRounds(count = 6): GrimorioRound[] {
  const targets = shuffle(SIGILS).slice(0, Math.min(count, SIGILS.length));
  return targets.map((target) => {
    const distractors = shuffle(
      SIGILS.filter((s) => s.id !== target.id),
    ).slice(0, 3);
    return {
      target,
      options: shuffle([target, ...distractors]),
    };
  });
}

function getStagePoints(stage: 1 | 2 | 3): number {
  if (stage === 1) return 30;
  if (stage === 2) return 20;
  return 10;
}

function getSigilColor(id: Sigil["id"]): string {
  if (id === "trampa-diablo" || id === "marca-de-cain" || id === "puerta-infierno") {
    return "text-red-400";
  }
  if (id === "destierro-angelical" || id === "sigilo-enoquiano") {
    return "text-[#38BDF8]";
  }
  return "text-amber-400";
}

export default function GrimorioPage() {
  const [phase, setPhase] = useState<GamePhase>("setup");
  const [rounds, setRounds] = useState<GrimorioRound[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [resolved, setResolved] = useState<"hit" | "miss" | null>(null);
  const [score, setScore] = useState(0);
  const [decipheredCount, setDecipheredCount] = useState(0);
  const [lastEarned, setLastEarned] = useState(0);

  const savedRef = useRef(false);
  const currentRound = rounds[currentIndex];

  const startRun = () => {
    savedRef.current = false;
    setRounds(buildRounds(6));
    setCurrentIndex(0);
    setStage(1);
    setWrongIds([]);
    setResolved(null);
    setScore(0);
    setDecipheredCount(0);
    setLastEarned(0);
    setPhase("playing");
    playTrunkOpen();
  };

  const handleGuess = (sigilId: string) => {
    if (!currentRound || resolved !== null || wrongIds.includes(sigilId)) return;

    if (sigilId === currentRound.target.id) {
      const earned = getStagePoints(stage);
      playTriviaCorrect();
      setScore((s) => s + earned);
      setDecipheredCount((c) => c + 1);
      setLastEarned(earned);
      setResolved("hit");
      return;
    }

    playTriviaWrong();
    const nextWrong = [...wrongIds, sigilId];
    setWrongIds(nextWrong);

    if (stage < 3) {
      setStage((prev) => (prev === 1 ? 2 : 3));
    } else {
      setLastEarned(0);
      setResolved("miss");
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= rounds.length) {
      setPhase("summary");
      if (!savedRef.current) {
        savedRef.current = true;
        updateHunterProfile((prev) => ({
          ...prev,
          points: prev.points + score,
          gamesPlayed: prev.gamesPlayed + 1,
          bestGrimorioScore: Math.max(prev.bestGrimorioScore, score),
        }));
      }
      return;
    }
    setCurrentIndex((i) => i + 1);
    setStage(1);
    setWrongIds([]);
    setResolved(null);
    setLastEarned(0);
  };

  const visualClass =
    resolved !== null || stage === 3
      ? "scale-100 blur-0 opacity-100"
      : stage === 2
        ? "scale-115 blur-[2px] opacity-80"
        : "scale-150 blur-[6px] opacity-55";

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#E8DCC4]/75 hover:text-[#38BDF8] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al Diario
        </Link>
        <span className="text-xs font-typewriter uppercase tracking-widest text-[#38BDF8]">
          Grimorio Arcano · PoC 2
        </span>
      </div>

      <header className="text-center space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F3ECE1]">
          El <span className="text-[#38BDF8]">Grimorio</span>
        </h1>
        <p className="font-typewriter text-sm text-[#E8DCC4]/75">
          Descifra 6 sigilos del Diario de John antes de que la tinta se desvele
        </p>
      </header>

      {phase === "setup" && (
        <section className="ward-card journal-card rounded-2xl p-6 sm:p-8 space-y-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-[#F3ECE1]">
              Identifica la pista progresiva
            </h2>
            <p className="text-sm text-[#E8DCC4]/80 leading-relaxed">
              Cada símbolo aparece ampliado y borroso. Si fallas, la imagen se
              enfoca y se revela una nueva pista de los archivos del Búnker:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-xl mx-auto">
            <div className="rounded-lg bg-[#0D0C0B]/70 border border-[#A88952]/25 p-3.5">
              <div className="font-display font-bold text-amber-400 text-sm mb-1">
                Intento 1 · +30 pts
              </div>
              <p className="text-xs text-[#E8DCC4]/65">
                Silueta ampliada y difuminada, solo para ojos expertos.
              </p>
            </div>
            <div className="rounded-lg bg-[#0D0C0B]/70 border border-[#38BDF8]/30 p-3.5">
              <div className="font-display font-bold text-[#38BDF8] text-sm mb-1">
                Intento 2 · +20 pts
              </div>
              <p className="text-xs text-[#E8DCC4]/65">
                Más nitidez y se desbloquea el efecto protector del sigilo.
              </p>
            </div>
            <div className="rounded-lg bg-[#0D0C0B]/70 border border-emerald-500/30 p-3.5">
              <div className="font-display font-bold text-emerald-400 text-sm mb-1">
                Intento 3 · +10 pts
              </div>
              <p className="text-xs text-[#E8DCC4]/65">
                Imagen nítida al completo y nota del Diario de John.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={startRun}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-base cursor-pointer transition-colors"
          >
            <Eye className="w-5 h-5" />
            Abrir El Grimorio
          </button>
        </section>
      )}

      {phase === "playing" && currentRound && (
        <section className="journal-card rounded-2xl p-5 sm:p-7 space-y-6">
          {/* HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A88952]/20 pb-3 text-xs sm:text-sm font-typewriter">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-[#0D0C0B] border border-[#A88952]/30 text-[#E8DCC4]">
                Sigilo {currentIndex + 1} / {rounds.length}
              </span>
              <span className="px-2.5 py-1 rounded bg-[#38BDF8]/15 border border-[#38BDF8]/35 text-[#38BDF8]">
                Enfoque {stage}/3 · +{getStagePoints(stage)} pts
              </span>
            </div>
            <span className="text-[#E8DCC4]/80">
              Puntos: <strong className="text-amber-400">{score}</strong>
            </span>
          </div>

          {/* Occult Sigil Frame */}
          <div className="relative rounded-2xl border border-[#A88952]/40 bg-[radial-gradient(circle_at_center,rgba(34,29,25,0.98)_0%,rgba(10,9,8,0.99)_100%)] h-56 sm:h-64 flex items-center justify-center overflow-hidden shadow-inner">
            <div
              className={`transition-all duration-500 ease-out ${visualClass} ${getSigilColor(currentRound.target.id)}`}
            >
              <SigilArt id={currentRound.target.id} className="w-40 h-40 sm:w-48 sm:h-48" />
            </div>

            {resolved === "hit" && (
              <div className="animate-stamp absolute top-4 right-4 px-3 py-1 border-4 border-emerald-400 text-emerald-300 font-display font-extrabold tracking-widest text-sm sm:text-base rounded uppercase bg-[#0D0C0B]/85">
                Descifrado
              </div>
            )}
            {resolved === "miss" && (
              <div className="animate-stamp absolute top-4 right-4 px-3 py-1 border-4 border-red-500 text-red-400 font-display font-extrabold tracking-widest text-sm sm:text-base rounded uppercase bg-[#0D0C0B]/85">
                Oculto
              </div>
            )}

            <span className="absolute bottom-2.5 left-3 text-[10px] font-typewriter uppercase tracking-widest text-[#A88952]/65">
              Archivo · Página {17 + currentIndex * 4}
            </span>
          </div>

          {/* Progressive clues */}
          {(stage >= 2 || resolved !== null) && (
            <div className="space-y-2">
              <div className="rounded-lg bg-sky-950/45 border border-[#38BDF8]/35 px-4 py-2.5 text-sm font-typewriter text-sky-200 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  <strong>Función:</strong> {currentRound.target.purpose}
                </span>
              </div>
              {(stage >= 3 || resolved !== null) && (
                <div className="parchment-note rounded-lg px-4 py-2.5 text-sm text-[#1f1a16]">
                  <strong className="font-typewriter uppercase text-xs text-[#991B1B] mr-1.5">
                    Diario de John:
                  </strong>
                  {currentRound.target.loreNote}
                </div>
              )}
            </div>
          )}

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentRound.options.map((opt) => {
              const isWrong = wrongIds.includes(opt.id);
              const isTarget = opt.id === currentRound.target.id;

              let btnClass =
                "bg-[#171412] border-[#A88952]/35 hover:border-[#38BDF8] text-[#F3ECE1]";
              if (resolved !== null) {
                if (isTarget) {
                  btnClass =
                    "bg-emerald-950/80 border-emerald-400 text-emerald-100";
                } else if (isWrong) {
                  btnClass =
                    "bg-red-950/50 border-red-700/50 text-red-300/60 line-through";
                } else {
                  btnClass =
                    "bg-[#171412]/40 border-[#A88952]/15 text-[#E8DCC4]/40";
                }
              } else if (isWrong) {
                btnClass =
                  "bg-red-950/55 border-red-600/60 text-red-300/65 line-through";
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isWrong || resolved !== null}
                  onClick={() => handleGuess(opt.id)}
                  className={`rounded-xl p-4 border text-left transition-all ${
                    !isWrong && resolved === null
                      ? "cursor-pointer"
                      : "cursor-default"
                  } ${btnClass}`}
                >
                  <span className="font-display font-bold text-sm sm:text-base">
                    {opt.name}
                  </span>
                </button>
              );
            })}
          </div>

          {resolved !== null && (
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p
                  className={`text-xs font-typewriter uppercase tracking-wider font-bold ${
                    resolved === "hit" ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {resolved === "hit"
                    ? `¡Sigilo descifrado! (+${lastEarned} pts)`
                    : `Era: ${currentRound.target.name}`}
                </p>
                <p className="text-sm text-[#E8DCC4]/80">
                  {currentRound.target.purpose}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-sm shrink-0 cursor-pointer transition-colors"
              >
                {currentIndex + 1 >= rounds.length
                  ? "Ver resultado"
                  : "Siguiente sigilo"}
              </button>
            </div>
          )}
        </section>
      )}

      {phase === "summary" && (
        <section className="ward-card journal-card rounded-2xl p-6 sm:p-8 text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
            <Trophy className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-3xl font-bold text-[#F3ECE1]">
              Grimorio cerrado
            </h2>
            <p className="text-sm text-[#E8DCC4]/75 font-typewriter">
              {decipheredCount >= 5
                ? "¡Digno de los Hombres de Letras! Reconoces cada runa."
                : "Buen repaso en el archivo del Búnker."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/30 p-4">
              <div className="text-2xl font-display font-bold text-amber-400">
                +{score}
              </div>
              <div className="text-[11px] text-[#E8DCC4]/60">Puntos</div>
            </div>
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/30 p-4">
              <div className="text-2xl font-display font-bold text-emerald-400">
                {decipheredCount}/{rounds.length}
              </div>
              <div className="text-[11px] text-[#E8DCC4]/60">Descifrados</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={startRun}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-sm cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Jugar otra vez
            </button>
            <Link
              href="/juegos/parejas"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#221D19] hover:bg-[#2c2520] text-[#F3ECE1] border border-amber-500/40 font-bold text-sm transition-colors"
            >
              Ir a Parejas
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
