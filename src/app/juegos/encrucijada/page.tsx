"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowLeft, Flame, RotateCcw, Skull } from "lucide-react";
import { SigilArt } from "@/components/SigilArt";
import { TRIVIA_QUESTIONS } from "@/data/trivia";
import type { TriviaQuestion } from "@/data/types";
import { playCrossroadsDeal } from "@/lib/hunter-audio";
import {
  getHunterProfileSnapshot,
  getServerHunterProfileSnapshot,
  subscribeHunterProfile,
  updateHunterProfile,
} from "@/lib/hunter-storage";

type DealPhase = "bet" | "question" | "result";

const INFERNAL_QUESTIONS = TRIVIA_QUESTIONS.filter(
  (q) => q.difficulty === "infernal",
);

function pickInfernalQuestion(): TriviaQuestion {
  return INFERNAL_QUESTIONS[
    Math.floor(Math.random() * INFERNAL_QUESTIONS.length)
  ];
}

export default function EncrucijadaPage() {
  const profile = useSyncExternalStore(
    subscribeHunterProfile,
    getHunterProfileSnapshot,
    getServerHunterProfileSnapshot,
  );
  const [phase, setPhase] = useState<DealPhase>("bet");
  const [wager, setWager] = useState<number>(25);
  const [onCredit, setOnCredit] = useState(false);
  const [question, setQuestion] = useState<TriviaQuestion | null>(null);
  const [won, setWon] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const startDeal = (amount: number, creditLoan: boolean) => {
    const pick = pickInfernalQuestion();
    setWager(amount);
    setOnCredit(creditLoan);
    setQuestion(pick);
    setSelectedOption(null);
    setPhase("question");
  };

  const resolveDeal = (optionIdx: number) => {
    if (!question || selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const isWin = optionIdx === question.correctIndex;
    setWon(isWin);
    playCrossroadsDeal(isWin);

    updateHunterProfile((prev) => ({
      ...prev,
      points: isWin
        ? prev.points + wager
        : onCredit
          ? Math.max(0, prev.points - wager)
          : Math.max(0, prev.points - wager),
      gamesPlayed: prev.gamesPlayed + 1,
      dealsWon: prev.dealsWon + (isWin ? 1 : 0),
      dealsLost: prev.dealsLost + (isWin ? 0 : 1),
    }));

    setPhase("result");
  };

  const hasEnough = profile.points >= 25;
  const presets = [25, 50, 100];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#E8DCC4]/75 hover:text-red-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al Diario
        </Link>
        <span className="text-xs font-typewriter uppercase tracking-widest text-red-400">
          Medianoche · Cruce de caminos
        </span>
      </div>

      <header className="text-center space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F3ECE1]">
          Pacto en la <span className="text-red-500">Encrucijada</span>
        </h1>
        <p className="font-typewriter text-sm text-[#E8DCC4]/75">
          &ldquo;Hola, muchachos.&rdquo; — Doble o nada contra el Rey del Infierno
        </p>
      </header>

      <section className="relative overflow-hidden rounded-2xl border border-red-800/60 bg-gradient-to-br from-[#2a0c0c] via-[#1a0d0b] to-[#120f0d] p-6 sm:p-8 shadow-2xl">
        <div className="absolute -right-10 -bottom-10 opacity-10 text-red-500 pointer-events-none">
          <SigilArt id="trampa-diablo" className="w-56 h-56" />
        </div>

        <div className="relative space-y-6">
          {phase === "bet" && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-red-800/40 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-red-950/90 border border-red-500/40 flex items-center justify-center text-red-400">
                    <Flame className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-typewriter uppercase text-red-400">
                      Crowley pregunta
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#F3ECE1]">
                      ¿Cuánto vale tu alma hoy?
                    </h2>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-display font-bold text-amber-400">
                    {profile.points} pts
                  </div>
                  <div className="text-[11px] font-typewriter text-[#E8DCC4]/60">
                    Tu saldo actual
                  </div>
                </div>
              </div>

              <p className="font-typewriter text-sm text-[#E8DCC4]/85 leading-relaxed">
                Un solo trato. Una sola pregunta de nivel{" "}
                <strong className="text-red-400">INFERNAL</strong>. Si aciertas,
                duplicas lo apostado. Si fallas, Crowley se lleva tus puntos.
              </p>

              {hasEnough ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {presets.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      disabled={profile.points < amt}
                      onClick={() => startDeal(amt, false)}
                      className="rounded-xl p-4 border border-red-500/40 bg-[#171412]/80 hover:bg-red-950/80 hover:border-red-400 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-all text-center"
                    >
                      <div className="font-display text-xl font-bold text-amber-400">
                        {amt}
                      </div>
                      <div className="text-[11px] font-typewriter text-[#E8DCC4]/70">
                        Ganar +{amt}
                      </div>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => startDeal(profile.points, false)}
                    className="rounded-xl p-4 border border-amber-500/50 bg-[#991B1B]/80 hover:bg-red-700 cursor-pointer transition-all text-center"
                  >
                    <div className="font-display text-lg font-bold text-[#F3ECE1]">
                      Todo o nada
                    </div>
                    <div className="text-[11px] font-typewriter text-amber-200">
                      {profile.points} pts
                    </div>
                  </button>
                </div>
              ) : (
                <div className="rounded-xl bg-[#0D0C0B]/70 border border-red-700/50 p-5 text-center space-y-4">
                  <p className="font-typewriter text-sm text-[#E8DCC4]/85">
                    &ldquo;Oh, qué pena... ni siquiera llevas 25 puntos en el
                    bolsillo. No importa: te adelanto{" "}
                    <strong className="text-red-400">25 almas a crédito</strong>{" "}
                    para que pruebes suerte.&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => startDeal(25, true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#991B1B] hover:bg-red-700 text-[#F3ECE1] font-bold text-sm border border-red-400/40 cursor-pointer transition-colors"
                  >
                    <Skull className="w-4 h-4" />
                    Aceptar crédito infernal (25 pts)
                  </button>
                </div>
              )}
            </>
          )}

          {phase === "question" && question && (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs font-typewriter border-b border-red-800/40 pb-3">
                <span className="text-red-400 uppercase tracking-widest">
                  Pregunta Infernal · Sin comodines
                </span>
                <span className="text-amber-400 font-bold">
                  En juego: {wager} pts
                </span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3ECE1] leading-snug">
                {question.question}
              </h2>

              <div className="grid grid-cols-1 gap-3">
                {question.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => resolveDeal(idx)}
                    className="flex items-center gap-3 text-left rounded-xl p-4 border border-red-500/35 bg-[#171412]/85 hover:bg-red-950/70 hover:border-red-400 text-[#F3ECE1] cursor-pointer transition-all"
                  >
                    <span className="w-7 h-7 rounded-md bg-red-950 border border-red-500/40 flex items-center justify-center text-xs font-typewriter font-bold text-red-300 shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm sm:text-base">{opt}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {phase === "result" && question && (
            <div className="text-center space-y-5">
              <div
                className={`w-16 h-16 mx-auto rounded-full border-2 flex items-center justify-center ${
                  won
                    ? "bg-emerald-950/80 border-emerald-400 text-emerald-300"
                    : "bg-red-950/90 border-red-500 text-red-400"
                }`}
              >
                {won ? <Flame className="w-8 h-8" /> : <Skull className="w-8 h-8" />}
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-3xl font-bold text-[#F3ECE1]">
                  {won ? "¡Has vencido a Crowley!" : "Pacto cobrado..."}
                </h2>
                <p className="font-typewriter text-sm text-[#E8DCC4]/85">
                  {won
                    ? `"Típico de los Winchester... toma tus +${wager} puntos y lárgate."`
                    : `"Fue un placer hacer negocios contigo. Me quedo tus ${wager} puntos."`}
                </p>
              </div>

              <div className="parchment-note rounded-xl p-4 text-left max-w-xl mx-auto">
                <p className="text-xs font-typewriter uppercase font-bold text-[#991B1B] mb-1">
                  Respuesta correcta: {question.options[question.correctIndex]}
                </p>
                <p className="text-sm text-[#1f1a16]">{question.explanation}</p>
              </div>

              <div className="text-lg font-display font-bold text-amber-400">
                Saldo actual: {profile.points} pts
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setPhase("bet")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#991B1B] hover:bg-red-700 text-[#F3ECE1] font-bold text-sm cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Otro trato
                </button>
                <Link
                  href="/juegos/maletero"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#221D19] hover:bg-[#2c2520] text-[#F3ECE1] border border-[#A88952]/40 font-semibold text-sm transition-colors"
                >
                  Ir al Maletero
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
