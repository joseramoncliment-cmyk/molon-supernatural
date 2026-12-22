"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Crosshair,
  Flame,
  Heart,
  Radio,
  RotateCcw,
  ShieldAlert,
  Timer,
} from "lucide-react";
import { BESTIARY } from "@/data/bestiary";
import { WEAPON_MAP, WEAPONS } from "@/data/weapons";
import type { Creature, Weapon, WeaponId } from "@/data/types";
import {
  playCazadoHit,
  playEmfBeep,
  playEmfFail,
  playTrunkOpen,
} from "@/lib/hunter-audio";
import { updateHunterProfile } from "@/lib/hunter-storage";

type GamePhase = "start" | "playing" | "feedback" | "gameover";

interface RoundData {
  creature: Creature;
  options: Weapon[];
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildRound(lastCreatureId?: string): RoundData {
  const candidates = lastCreatureId
    ? BESTIARY.filter((c) => c.id !== lastCreatureId)
    : BESTIARY;
  const creature = candidates[Math.floor(Math.random() * candidates.length)];
  const correctWeapon = WEAPON_MAP[creature.correctWeaponId];
  const distractors = shuffle(
    WEAPONS.filter((w) => w.id !== creature.correctWeaponId),
  ).slice(0, 3);
  return {
    creature,
    options: shuffle([correctWeapon, ...distractors]),
  };
}

function getTimerSeconds(streak: number): number {
  return Math.max(4, 7 - Math.floor(streak / 3) * 0.5);
}

export default function MaleteroPage() {
  const [phase, setPhase] = useState<GamePhase>("start");
  const [round, setRound] = useState<RoundData | null>(null);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreakRun, setBestStreakRun] = useState(0);
  const [huntedCount, setHuntedCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(7);
  const [maxTime, setMaxTime] = useState(7);
  const [selectedWeaponId, setSelectedWeaponId] = useState<WeaponId | null>(null);
  const [lastOutcome, setLastOutcome] = useState<"hit" | "miss" | "timeout" | null>(null);
  const [pointsEarned, setPointsEarned] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const savedRef = useRef(false);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const finishGame = useCallback(
    (finalScore: number, finalBestStreak: number) => {
      stopTimer();
      setPhase("gameover");
      if (!savedRef.current) {
        savedRef.current = true;
        setPointsEarned(finalScore);
        updateHunterProfile((prev) => ({
          ...prev,
          points: prev.points + finalScore,
          gamesPlayed: prev.gamesPlayed + 1,
          bestMaleteroStreak: Math.max(prev.bestMaleteroStreak, finalBestStreak),
        }));
      }
    },
    [stopTimer],
  );

  const handleAnswer = useCallback(
    (weaponId: WeaponId | null) => {
      if (!round || phase !== "playing") return;
      stopTimer();
      setSelectedWeaponId(weaponId);

      const isCorrect = weaponId === round.creature.correctWeaponId;
      if (isCorrect) {
        playCazadoHit();
        const nextStreak = streak + 1;
        const multiplier = Math.min(4, 1 + Math.floor((nextStreak - 1) / 3));
        const earned = 10 * multiplier;
        setScore((s) => s + earned);
        setStreak(nextStreak);
        setBestStreakRun((b) => Math.max(b, nextStreak));
        setHuntedCount((c) => c + 1);
        setLastOutcome("hit");
      } else {
        playEmfFail();
        setLives((l) => l - 1);
        setStreak(0);
        setLastOutcome(weaponId === null ? "timeout" : "miss");
      }
      setPhase("feedback");
    },
    [phase, round, stopTimer, streak],
  );

  useEffect(() => {
    if (phase !== "playing") {
      stopTimer();
      return;
    }
    const startedAt = Date.now();
    const durationMs = maxTime * 1000;

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, (durationMs - elapsed) / 1000);
      setTimeLeft(remaining);
      if (remaining <= 0) {
        stopTimer();
        handleAnswer(null);
      }
    }, 60);

    return stopTimer;
  }, [phase, maxTime, stopTimer, handleAnswer]);

  const startGame = () => {
    savedRef.current = false;
    setLives(3);
    setScore(0);
    setStreak(0);
    setBestStreakRun(0);
    setHuntedCount(0);
    setPointsEarned(0);
    setSelectedWeaponId(null);
    setLastOutcome(null);
    const nextRound = buildRound();
    const initialTime = getTimerSeconds(0);
    setRound(nextRound);
    setMaxTime(initialTime);
    setTimeLeft(initialTime);
    setPhase("playing");
    playTrunkOpen();
    playEmfBeep(nextRound.creature.emfLevel);
  };

  const nextRound = () => {
    if (lives <= 0) {
      finishGame(score, bestStreakRun);
      return;
    }
    const duration = getTimerSeconds(streak);
    const created = buildRound(round?.creature.id);
    setSelectedWeaponId(null);
    setLastOutcome(null);
    setRound(created);
    setMaxTime(duration);
    setTimeLeft(duration);
    setPhase("playing");
    playEmfBeep(created.creature.emfLevel);
  };

  const multiplier = Math.min(4, 1 + Math.floor(Math.max(0, streak - 1) / 3));
  const timerPercent = Math.max(0, Math.min(100, (timeLeft / maxTime) * 100));

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#E8DCC4]/75 hover:text-amber-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al Diario
        </Link>
        <span className="text-xs font-typewriter uppercase tracking-widest text-[#A88952]">
          Impala &apos;67 · KAZ 2Y5
        </span>
      </div>

      <header className="text-center space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F3ECE1]">
          El Maletero <span className="text-amber-500">Winchester</span>
        </h1>
        <p className="font-typewriter text-sm text-[#E8DCC4]/75">
          Identifica la amenaza del EMF y saca el arma correcta de <em>Baby</em>
        </p>
      </header>

      {phase === "start" && (
        <section className="journal-card rounded-2xl p-6 sm:p-8 space-y-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-xl bg-amber-600/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Crosshair className="w-8 h-8" />
          </div>
          <div className="space-y-3 max-w-xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-[#F3ECE1]">
              ¿Qué guardas en el maletero?
            </h2>
            <p className="text-sm text-[#E8DCC4]/80 leading-relaxed">
              Te saltará una criatura del bestiario con su lectura EMF y pistas
              de campo. Elige el arma o ritual adecuado entre 4 opciones antes
              de que el reloj llegue a cero.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-xl mx-auto">
            <div className="rounded-lg bg-[#0D0C0B]/70 border border-[#A88952]/25 p-3.5">
              <div className="flex items-center gap-2 text-red-400 font-semibold text-sm mb-1">
                <Heart className="w-4 h-4" /> 3 vidas
              </div>
              <p className="text-xs text-[#E8DCC4]/65">
                Fallar o agotar el tiempo te cuesta una vida y reinicia la racha.
              </p>
            </div>
            <div className="rounded-lg bg-[#0D0C0B]/70 border border-[#A88952]/25 p-3.5">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm mb-1">
                <Timer className="w-4 h-4" /> 7s → 4s
              </div>
              <p className="text-xs text-[#E8DCC4]/65">
                Cada 3 aciertos seguidos se acelera el reloj de la caza.
              </p>
            </div>
            <div className="rounded-lg bg-[#0D0C0B]/70 border border-[#A88952]/25 p-3.5">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm mb-1">
                <Flame className="w-4 h-4" /> Racha x4
              </div>
              <p className="text-xs text-[#E8DCC4]/65">
                Encadena cazas para multiplicar los puntos para tu rango.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-base transition-colors cursor-pointer"
          >
            <Crosshair className="w-5 h-5" />
            Abrir el Maletero
          </button>
        </section>
      )}

      {(phase === "playing" || phase === "feedback") && round && (
        <section
          className={`journal-card rounded-2xl p-5 sm:p-7 space-y-6 transition-all ${
            phase === "feedback" && lastOutcome !== "hit" ? "animate-emf-error" : ""
          }`}
        >
          {/* HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A88952]/20 pb-4">
            <div className="flex items-center gap-1.5" aria-label={`Vidas: ${lives}`}>
              {[0, 1, 2].map((idx) => (
                <Heart
                  key={idx}
                  className={`w-5 h-5 transition-all ${
                    idx < lives
                      ? "text-red-500 fill-red-500"
                      : "text-[#E8DCC4]/20"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-4 text-sm font-typewriter">
              <span className="text-[#E8DCC4]/80">
                Racha:{" "}
                <strong className="text-amber-400">
                  {streak} (x{multiplier})
                </strong>
              </span>
              <span className="text-[#E8DCC4]/80">
                Puntos: <strong className="text-amber-400">{score}</strong>
              </span>
            </div>
          </div>

          {/* Timer bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-typewriter">
              <span className="inline-flex items-center gap-1.5 text-amber-400">
                <Radio className="w-3.5 h-3.5" />
                Alerta EMF Nivel {round.creature.emfLevel}
              </span>
              <span
                className={
                  timeLeft <= 2.2 ? "text-red-400 font-bold" : "text-[#E8DCC4]/75"
                }
              >
                {timeLeft.toFixed(1)}s
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[#0D0C0B] border border-[#A88952]/30 overflow-hidden">
              <div
                className={`h-full transition-all duration-75 ${
                  timerPercent > 50
                    ? "bg-emerald-500"
                    : timerPercent > 25
                      ? "bg-amber-500"
                      : "bg-red-600"
                }`}
                style={{ width: `${timerPercent}%` }}
              />
            </div>
          </div>

          {/* Creature Card */}
          <div className="relative parchment-note rounded-xl p-5 sm:p-6">
            {phase === "feedback" && lastOutcome === "hit" && (
              <div className="animate-stamp absolute top-3 right-3 px-3 py-1 border-4 border-[#991B1B] text-[#991B1B] font-display font-extrabold tracking-widest text-sm sm:text-base rounded uppercase bg-[#E8DCC4]/85">
                Cazado
              </div>
            )}
            {phase === "feedback" && lastOutcome !== "hit" && (
              <div className="animate-stamp absolute top-3 right-3 px-3 py-1 border-4 border-red-700 text-red-700 font-display font-extrabold tracking-widest text-sm sm:text-base rounded uppercase bg-[#E8DCC4]/90">
                {lastOutcome === "timeout" ? "Tiempo" : "Fallaste"}
              </div>
            )}

            <div className="flex items-center gap-2 mb-3">
              <span className="text-[11px] font-typewriter uppercase tracking-wider px-2 py-0.5 rounded bg-[#1f1a16]/10 border border-[#1f1a16]/25 font-bold">
                Expediente de campo
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <span
                    key={lvl}
                    className={`w-2.5 h-2.5 rounded-full ${
                      lvl <= round.creature.emfLevel
                        ? lvl >= 5
                          ? "bg-red-600"
                          : lvl >= 4
                            ? "bg-amber-600"
                            : "bg-emerald-600"
                        : "bg-[#1f1a16]/15"
                    }`}
                  />
                ))}
              </div>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1f1a16] pr-24">
              {round.creature.name}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {round.creature.clues.map((clue) => (
                <li
                  key={clue}
                  className="text-xs font-typewriter px-2.5 py-1 rounded bg-[#1f1a16]/10 text-[#2c2520] border border-[#1f1a16]/15"
                >
                  • {clue}
                </li>
              ))}
            </ul>
          </div>

          {/* Trunk Weapon Options */}
          <div className="space-y-2.5">
            <p className="text-xs uppercase tracking-widest font-typewriter text-[#A88952]">
              Elige un arma del maletero:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {round.options.map((weapon) => {
                const isCorrect = weapon.id === round.creature.correctWeaponId;
                const isSelected = weapon.id === selectedWeaponId;

                let btnClass =
                  "bg-[#171412] border-[#A88952]/35 hover:border-amber-500 hover:bg-[#221D19] text-[#F3ECE1]";
                if (phase === "feedback") {
                  if (isCorrect) {
                    btnClass =
                      "bg-emerald-950/80 border-emerald-400 text-emerald-100";
                  } else if (isSelected) {
                    btnClass = "bg-red-950/80 border-red-500 text-red-100";
                  } else {
                    btnClass =
                      "bg-[#171412]/50 border-[#A88952]/15 text-[#E8DCC4]/40";
                  }
                }

                return (
                  <button
                    key={weapon.id}
                    type="button"
                    disabled={phase === "feedback"}
                    onClick={() => handleAnswer(weapon.id)}
                    className={`text-left rounded-xl p-4 border transition-all ${
                      phase === "playing" ? "cursor-pointer" : "cursor-default"
                    } ${btnClass}`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-display font-bold text-base">
                        {weapon.name}
                      </span>
                      <span className="text-[10px] font-typewriter uppercase px-2 py-0.5 rounded border border-current/30 opacity-80">
                        {weapon.tag}
                      </span>
                    </div>
                    <p className="text-xs opacity-75 leading-snug">
                      {weapon.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {phase === "feedback" && (
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-typewriter uppercase tracking-wider">
                  <ShieldAlert
                    className={`w-4 h-4 ${
                      lastOutcome === "hit" ? "text-emerald-400" : "text-red-400"
                    }`}
                  />
                  <span
                    className={
                      lastOutcome === "hit" ? "text-emerald-400" : "text-red-400"
                    }
                  >
                    {lastOutcome === "hit"
                      ? "¡Bien tirado, cazador!"
                      : `Arma correcta: ${WEAPON_MAP[round.creature.correctWeaponId].name}`}
                  </span>
                </div>
                <p className="text-sm text-[#E8DCC4]/85">
                  {round.creature.loreNote}
                </p>
              </div>
              <button
                type="button"
                onClick={nextRound}
                className="px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-sm shrink-0 cursor-pointer transition-colors"
              >
                {lives <= 0 ? "Ver resumen" : "Siguiente amenaza"}
              </button>
            </div>
          )}
        </section>
      )}

      {phase === "gameover" && (
        <section className="journal-card rounded-2xl p-6 sm:p-8 text-center space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-typewriter uppercase tracking-[0.2em] text-red-400">
              Fin de la patrulla
            </span>
            <h2 className="font-display text-3xl font-bold text-[#F3ECE1]">
              ¡Hora de volver al Búnker!
            </h2>
            <p className="text-sm text-[#E8DCC4]/75 font-typewriter">
              Tus puntos ya se han sumado a tu Ficha del Cazador.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/30 p-4">
              <div className="text-2xl font-display font-bold text-amber-400">
                +{pointsEarned}
              </div>
              <div className="text-[11px] text-[#E8DCC4]/60">Puntos</div>
            </div>
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/30 p-4">
              <div className="text-2xl font-display font-bold text-emerald-400">
                {huntedCount}
              </div>
              <div className="text-[11px] text-[#E8DCC4]/60">Cazadas</div>
            </div>
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/30 p-4">
              <div className="text-2xl font-display font-bold text-[#38BDF8]">
                {bestStreakRun}
              </div>
              <div className="text-[11px] text-[#E8DCC4]/60">Mejor racha</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-sm cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Volver a cazar
            </button>
            <Link
              href="/juegos/encrucijada"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#991B1B] hover:bg-red-700 text-[#F3ECE1] font-bold text-sm transition-colors"
            >
              Apostar en la Encrucijada
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
