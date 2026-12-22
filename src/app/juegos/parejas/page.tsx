"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Flame,
  Layers,
  RotateCcw,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { SigilArt } from "@/components/SigilArt";
import { LOGICAL_PAIRS, PAIR_DECK_LABELS } from "@/data/pairs";
import type { PairDeckId, SigilId } from "@/data/types";
import {
  playCazadoHit,
  playEmfFail,
  playTrunkOpen,
} from "@/lib/hunter-audio";
import { updateHunterProfile } from "@/lib/hunter-storage";

type GamePhase = "setup" | "playing" | "summary";

interface BoardCard {
  uid: string;
  pairId: string;
  side: "left" | "right";
  label: string;
  tag: string;
  sigilId?: SigilId;
  loreNote: string;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeck(deckId: PairDeckId): BoardCard[] {
  const pairs = LOGICAL_PAIRS.filter((p) => p.deck === deckId);
  const cards: BoardCard[] = [];
  for (const pair of pairs) {
    cards.push({
      uid: `${pair.id}-left`,
      pairId: pair.id,
      side: "left",
      label: pair.leftLabel,
      tag: pair.leftTag,
      sigilId: pair.sigilId,
      loreNote: pair.loreNote,
    });
    cards.push({
      uid: `${pair.id}-right`,
      pairId: pair.id,
      side: "right",
      label: pair.rightLabel,
      tag: pair.rightTag,
      loreNote: pair.loreNote,
    });
  }
  return shuffle(cards);
}

const DECK_ORDER: PairDeckId[] = ["bestiario", "personajes", "sigilos"];

export default function ParejasPage() {
  const [phase, setPhase] = useState<GamePhase>("setup");
  const [selectedDeck, setSelectedDeck] = useState<PairDeckId>("bestiario");
  const [cards, setCards] = useState<BoardCard[]>([]);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [mismatchUids, setMismatchUids] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lastLore, setLastLore] = useState<string | null>(null);
  const [finalPoints, setFinalPoints] = useState(0);

  const flipBackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lockedRef = useRef(false);
  const savedRef = useRef(false);

  useEffect(() => {
    return () => {
      if (flipBackTimerRef.current) {
        clearTimeout(flipBackTimerRef.current);
      }
    };
  }, []);

  const startGame = (deckId: PairDeckId = selectedDeck) => {
    if (flipBackTimerRef.current) {
      clearTimeout(flipBackTimerRef.current);
      flipBackTimerRef.current = null;
    }
    lockedRef.current = false;
    savedRef.current = false;
    setSelectedDeck(deckId);
    setCards(buildDeck(deckId));
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMismatchUids([]);
    setAttempts(0);
    setStreak(0);
    setBestStreak(0);
    setLastLore(null);
    setFinalPoints(0);
    setPhase("playing");
    playTrunkOpen();
  };

  const handleCardClick = (card: BoardCard) => {
    if (lockedRef.current || phase !== "playing") return;
    if (matchedPairIds.includes(card.pairId)) return;
    if (flippedUids.includes(card.uid)) return;

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length < 2) return;

    const first = cards.find((c) => c.uid === nextFlipped[0]);
    if (!first) return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (first.pairId === card.pairId && first.side !== card.side) {
      // Match!
      playCazadoHit();
      const nextMatched = [...matchedPairIds, card.pairId];
      const nextStreak = streak + 1;
      const nextBestStreak = Math.max(bestStreak, nextStreak);
      setMatchedPairIds(nextMatched);
      setFlippedUids([]);
      setStreak(nextStreak);
      setBestStreak(nextBestStreak);
      setLastLore(`${first.side === "left" ? first.label : card.label} ↔ ${first.side === "right" ? first.label : card.label}: ${card.loreNote}`);

      if (nextMatched.length === 6) {
        const efficiencyBonus = Math.max(0, (14 - nextAttempts) * 8);
        const streakBonus = nextBestStreak * 10;
        const total = 60 + efficiencyBonus + streakBonus;
        setFinalPoints(total);
        if (!savedRef.current) {
          savedRef.current = true;
          updateHunterProfile((prev) => ({
            ...prev,
            points: prev.points + total,
            gamesPlayed: prev.gamesPlayed + 1,
            parejasWon: prev.parejasWon + 1,
          }));
        }
        lockedRef.current = true;
        flipBackTimerRef.current = setTimeout(() => {
          lockedRef.current = false;
          setPhase("summary");
        }, 700);
      }
    } else {
      // Mismatch
      playEmfFail();
      setStreak(0);
      setMismatchUids(nextFlipped);
      lockedRef.current = true;
      flipBackTimerRef.current = setTimeout(() => {
        setFlippedUids([]);
        setMismatchUids([]);
        lockedRef.current = false;
      }, 800);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#E8DCC4]/75 hover:text-amber-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al Diario
        </Link>
        <span className="text-xs font-typewriter uppercase tracking-widest text-amber-400">
          Mesa de Asociación · PoC 2
        </span>
      </div>

      <header className="text-center space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F3ECE1]">
          Parejas del <span className="text-amber-500">Bestiario</span>
        </h1>
        <p className="font-typewriter text-sm text-[#E8DCC4]/75">
          Memory lógico: une cada concepto con su pareja del universo Winchester
        </p>
      </header>

      {phase === "setup" && (
        <section className="ward-card journal-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-xl bg-amber-600/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Layers className="w-7 h-7" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#F3ECE1]">
              Elige tu mazo de caza
            </h2>
            <p className="text-sm text-[#E8DCC4]/75 max-w-lg mx-auto">
              Tablero de 12 cartas (6 parejas lógicas). Cuantos menos intentos
              y mayor racha encadenes, más puntos para tu rango.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {DECK_ORDER.map((deckId) => {
              const info = PAIR_DECK_LABELS[deckId];
              const isSelected = selectedDeck === deckId;
              return (
                <button
                  key={deckId}
                  type="button"
                  onClick={() => setSelectedDeck(deckId)}
                  className={`rounded-xl p-4 border text-left transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? "bg-amber-600/15 border-amber-400 text-[#F3ECE1] shadow-[0_0_20px_rgba(217,119,6,0.2)]"
                      : "bg-[#171412] border-[#A88952]/30 text-[#E8DCC4]/80 hover:border-amber-500/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-typewriter uppercase tracking-widest text-amber-400">
                      6 parejas
                    </span>
                    {deckId === "sigilos" && (
                      <SigilArt id="anti-posesion" className="w-5 h-5 text-amber-400/80" />
                    )}
                  </div>
                  <div className="font-display font-bold text-base">
                    {info.title}
                  </div>
                  <p className="text-xs opacity-75 leading-snug">
                    {info.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => startGame(selectedDeck)}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-base cursor-pointer transition-colors"
            >
              <Layers className="w-5 h-5" />
              Barajar expediente
            </button>
          </div>
        </section>
      )}

      {phase === "playing" && (
        <section className="journal-card rounded-2xl p-4 sm:p-6 space-y-5">
          {/* HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A88952]/20 pb-3 text-xs sm:text-sm font-typewriter">
            <span className="px-2.5 py-1 rounded bg-[#0D0C0B] border border-[#A88952]/30 text-amber-400">
              {PAIR_DECK_LABELS[selectedDeck].title}
            </span>
            <div className="flex flex-wrap items-center gap-4 text-[#E8DCC4]/85">
              <span>
                Parejas:{" "}
                <strong className="text-emerald-400">
                  {matchedPairIds.length}/6
                </strong>
              </span>
              <span>
                Intentos: <strong className="text-[#F3ECE1]">{attempts}</strong>
              </span>
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                Racha: <strong className="text-amber-400">{streak}</strong>
              </span>
            </div>
          </div>

          {/* 12-card grid (3x4 mobile, 4x3 desktop) */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
            {cards.map((card) => {
              const isMatched = matchedPairIds.includes(card.pairId);
              const isFlipped = flippedUids.includes(card.uid) || isMatched;
              const isMismatch = mismatchUids.includes(card.uid);

              if (!isFlipped) {
                return (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleCardClick(card)}
                    aria-label="Voltear carta"
                    className="group aspect-[3/4] sm:aspect-[4/4] rounded-xl bg-gradient-to-br from-[#221D19] to-[#120f0d] border border-[#A88952]/35 hover:border-amber-400 flex flex-col items-center justify-center gap-2 p-2 cursor-pointer transition-all hover:-translate-y-0.5 shadow-md"
                  >
                    <SigilArt
                      id="anti-posesion"
                      className="w-9 h-9 sm:w-11 sm:h-11 text-[#A88952]/45 group-hover:text-amber-400/80 transition-colors"
                    />
                    <span className="text-[9px] sm:text-[10px] font-typewriter uppercase tracking-widest text-[#A88952]/60 group-hover:text-amber-300/80">
                      Winchester
                    </span>
                  </button>
                );
              }

              const badgeStyle =
                card.side === "left"
                  ? "bg-amber-600/20 text-amber-300 border-amber-500/40"
                  : "bg-[#38BDF8]/15 text-[#38BDF8] border-[#38BDF8]/40";

              return (
                <button
                  key={card.uid}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleCardClick(card)}
                  className={`aspect-[3/4] sm:aspect-[4/4] rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-center text-center gap-1.5 border transition-all ${
                    isMatched
                      ? "bg-emerald-950/65 border-emerald-400/80 text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,0.22)] cursor-default"
                      : isMismatch
                        ? "bg-red-950/80 border-red-500 text-red-100 animate-emf-error cursor-default"
                        : "parchment-note border-amber-500/70 cursor-default"
                  }`}
                >
                  <span
                    className={`text-[9px] font-typewriter uppercase tracking-wider px-1.5 py-0.5 rounded border ${
                      isMatched
                        ? "bg-emerald-900/70 text-emerald-200 border-emerald-400/40"
                        : isMismatch
                          ? "bg-red-900/70 text-red-200 border-red-400/40"
                          : badgeStyle
                    }`}
                  >
                    {card.tag}
                  </span>

                  {card.sigilId && (
                    <SigilArt
                      id={card.sigilId}
                      className={`w-7 h-7 sm:w-9 sm:h-9 ${
                        isMatched ? "text-emerald-300" : "text-[#1f1a16]"
                      }`}
                    />
                  )}

                  <span
                    className={`font-display font-bold text-[11px] sm:text-xs leading-tight ${
                      isMatched || isMismatch ? "text-[#F3ECE1]" : "text-[#1f1a16]"
                    }`}
                  >
                    {card.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Lore status strip */}
          <div className="min-h-[3.25rem] rounded-xl bg-[#0D0C0B]/75 border border-[#A88952]/25 px-4 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm font-typewriter text-[#E8DCC4]/85">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {lastLore ??
                `Encuentra pares combinando ${PAIR_DECK_LABELS[selectedDeck].leftTitle} + ${PAIR_DECK_LABELS[selectedDeck].rightTitle}.`}
            </span>
          </div>
        </section>
      )}

      {phase === "summary" && (
        <section className="ward-card journal-card rounded-2xl p-6 sm:p-8 text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-950/70 border border-emerald-400/50 flex items-center justify-center text-emerald-300">
            <Trophy className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-typewriter uppercase tracking-[0.2em] text-emerald-400">
              Expediente emparejado
            </span>
            <h2 className="font-display text-3xl font-bold text-[#F3ECE1]">
              ¡Mazo completado!
            </h2>
            <p className="text-sm text-[#E8DCC4]/75 font-typewriter">
              Tus puntos ya se han guardado en la Ficha del Cazador.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/30 p-4">
              <div className="text-2xl font-display font-bold text-amber-400">
                +{finalPoints}
              </div>
              <div className="text-[11px] text-[#E8DCC4]/60">Puntos</div>
            </div>
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/30 p-4">
              <div className="text-2xl font-display font-bold text-[#F3ECE1]">
                {attempts}
              </div>
              <div className="text-[11px] text-[#E8DCC4]/60">Intentos</div>
            </div>
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/30 p-4">
              <div className="text-2xl font-display font-bold text-emerald-400">
                {bestStreak}
              </div>
              <div className="text-[11px] text-[#E8DCC4]/60">Mejor racha</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPhase("setup")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-sm cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Otro mazo
            </button>
            <Link
              href="/juegos/grimorio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#221D19] hover:bg-[#2c2520] text-[#F3ECE1] border border-[#38BDF8]/45 font-bold text-sm transition-colors"
            >
              Probar El Grimorio
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
