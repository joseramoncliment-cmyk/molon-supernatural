"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  BrainCircuit,
  PhoneCall,
  RotateCcw,
  Sparkles,
  Trophy,
} from "lucide-react";
import { CATEGORY_LABELS, TRIVIA_QUESTIONS } from "@/data/trivia";
import type { TriviaCategory, TriviaQuestion } from "@/data/types";
import {
  playEmfBeep,
  playTriviaCorrect,
  playTriviaWrong,
} from "@/lib/hunter-audio";
import { updateHunterProfile } from "@/lib/hunter-storage";

type CategoryFilter = "todas" | TriviaCategory;
type Phase = "setup" | "playing" | "summary";

const BOBBY_QUOTES = [
  "¡Cazurro! Te quito dos opciones para que no metas la pata.",
  "He mirado en los libros de Sioux Falls: descarta esas dos.",
  "Menos mal que siempre te saco las castañas del fuego.",
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function TrivialPage() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("todas");
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const [bobbyUsesLeft, setBobbyUsesLeft] = useState(1);
  const [bobbyMessage, setBobbyMessage] = useState<string | null>(null);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);

  const [castielUsesLeft, setCastielUsesLeft] = useState(2);
  const [showCastielHint, setShowCastielHint] = useState(false);

  const savedRef = useRef(false);

  const currentQuestion = questions[currentIndex];

  const startRound = (category: CategoryFilter = selectedCategory) => {
    savedRef.current = false;
    const pool =
      category === "todas"
        ? TRIVIA_QUESTIONS
        : TRIVIA_QUESTIONS.filter((q) => q.category === category);
    const chosen = shuffle(pool).slice(0, Math.min(10, pool.length));

    setSelectedCategory(category);
    setQuestions(chosen);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCorrectCount(0);
    setBobbyUsesLeft(1);
    setBobbyMessage(null);
    setEliminatedOptions([]);
    setCastielUsesLeft(2);
    setShowCastielHint(false);
    setPhase("playing");
  };

  const handleSelectOption = (idx: number) => {
    if (!currentQuestion || selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      playTriviaCorrect();
      const bonus = currentQuestion.difficulty === "infernal" ? 25 : 15;
      setScore((s) => s + bonus);
      setCorrectCount((c) => c + 1);
    } else {
      playTriviaWrong();
    }
  };

  const useBobbyLifeline = () => {
    if (
      !currentQuestion ||
      bobbyUsesLeft <= 0 ||
      selectedOption !== null ||
      eliminatedOptions.length > 0
    ) {
      return;
    }
    playEmfBeep(2);
    const wrongIndices = [0, 1, 2, 3].filter(
      (i) => i !== currentQuestion.correctIndex,
    );
    const toRemove = shuffle(wrongIndices).slice(0, 2);
    setEliminatedOptions(toRemove);
    setBobbyUsesLeft((u) => u - 1);
    setBobbyMessage(
      BOBBY_QUOTES[Math.floor(Math.random() * BOBBY_QUOTES.length)],
    );
  };

  const useCastielLifeline = () => {
    if (!currentQuestion || castielUsesLeft <= 0 || showCastielHint || selectedOption !== null) {
      return;
    }
    playEmfBeep(2);
    setShowCastielHint(true);
    setCastielUsesLeft((u) => u - 1);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setPhase("summary");
      if (!savedRef.current) {
        savedRef.current = true;
        updateHunterProfile((prev) => ({
          ...prev,
          points: prev.points + score,
          gamesPlayed: prev.gamesPlayed + 1,
          bestTriviaScore: Math.max(prev.bestTriviaScore, score),
        }));
      }
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedOption(null);
    setEliminatedOptions([]);
    setBobbyMessage(null);
    setShowCastielHint(false);
  };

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
        <span className="text-xs font-typewriter uppercase tracking-widest text-[#38BDF8]">
          Archivos del Búnker
        </span>
      </div>

      <header className="text-center space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F3ECE1]">
          Trivial del <span className="text-[#38BDF8]">Cazador</span>
        </h1>
        <p className="font-typewriter text-sm text-[#E8DCC4]/75">
          Usa la cabeza, llama a Bobby o pide una pista angelical a Castiel
        </p>
      </header>

      {phase === "setup" && (
        <section className="journal-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
              <BrainCircuit className="w-7 h-7" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#F3ECE1]">
              Elige tu categoría
            </h2>
            <p className="text-sm text-[#E8DCC4]/75">
              Ronda mixta de 10 preguntas o especialízate en un tomo concreto.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {(["todas", "bestiario", "episodios", "citas", "arsenal", "rock"] as CategoryFilter[]).map(
              (cat) => {
                const isSelected = selectedCategory === cat;
                const count =
                  cat === "todas"
                    ? TRIVIA_QUESTIONS.length
                    : TRIVIA_QUESTIONS.filter((q) => q.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-xl p-3.5 border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#38BDF8]/15 border-[#38BDF8] text-[#F3ECE1]"
                        : "bg-[#171412] border-[#A88952]/30 text-[#E8DCC4]/80 hover:border-[#A88952]/60"
                    }`}
                  >
                    <div className="font-display font-bold text-sm">
                      {cat === "todas" ? "Todas (Mixta)" : CATEGORY_LABELS[cat]}
                    </div>
                    <div className="text-[11px] font-typewriter opacity-70 mt-0.5">
                      {cat === "todas" ? `10 de ${count}` : `${count} preguntas`}
                    </div>
                  </button>
                );
              },
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 border-t border-[#A88952]/20 text-xs font-typewriter text-[#E8DCC4]/75">
            <span className="inline-flex items-center gap-1.5">
              <PhoneCall className="w-4 h-4 text-amber-400" />
              Llamar a Bobby (50/50): 1 uso
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#38BDF8]" />
              Pista de Castiel: 2 usos
            </span>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => startRound(selectedCategory)}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-base cursor-pointer transition-colors"
            >
              Empezar ronda
            </button>
          </div>
        </section>
      )}

      {phase === "playing" && currentQuestion && (
        <section className="journal-card rounded-2xl p-5 sm:p-7 space-y-6">
          {/* Progress HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A88952]/20 pb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-typewriter px-2.5 py-1 rounded bg-[#0D0C0B] border border-[#A88952]/30 text-[#E8DCC4]">
                Pregunta {currentIndex + 1} / {questions.length}
              </span>
              <span className="text-xs font-typewriter uppercase px-2.5 py-1 rounded bg-[#38BDF8]/15 border border-[#38BDF8]/35 text-[#38BDF8]">
                {CATEGORY_LABELS[currentQuestion.category]}
              </span>
              {currentQuestion.difficulty === "infernal" && (
                <span className="text-xs font-typewriter uppercase px-2.5 py-1 rounded bg-red-950/80 border border-red-500/40 text-red-300">
                  Infernal (+25)
                </span>
              )}
            </div>
            <div className="font-typewriter text-sm text-[#E8DCC4]/80">
              Puntos: <strong className="text-amber-400">{score}</strong>
            </div>
          </div>

          {/* Lifelines */}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={useBobbyLifeline}
              disabled={bobbyUsesLeft <= 0 || selectedOption !== null || eliminatedOptions.length > 0}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border border-amber-500/40 bg-amber-600/10 text-amber-300 hover:bg-amber-600/20 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Llamar a Bobby ({bobbyUsesLeft})
            </button>
            <button
              type="button"
              onClick={useCastielLifeline}
              disabled={castielUsesLeft <= 0 || showCastielHint || selectedOption !== null}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8] hover:bg-[#38BDF8]/20 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Pista de Castiel ({castielUsesLeft})
            </button>
          </div>

          {/* Question */}
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3ECE1] leading-snug">
            {currentQuestion.question}
          </h2>

          {bobbyMessage && (
            <div className="rounded-lg bg-amber-950/50 border border-amber-500/40 px-4 py-2.5 text-sm font-typewriter text-amber-200">
              <strong>Bobby:</strong> &ldquo;{bobbyMessage}&rdquo;
            </div>
          )}

          {showCastielHint && (
            <div className="rounded-lg bg-sky-950/50 border border-[#38BDF8]/40 px-4 py-2.5 text-sm font-typewriter text-sky-200">
              <strong>Castiel:</strong> &ldquo;{currentQuestion.castielHint}&rdquo;
            </div>
          )}

          {/* Options */}
          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.options.map((option, idx) => {
              const isEliminated = eliminatedOptions.includes(idx);
              const isCorrect = idx === currentQuestion.correctIndex;
              const isSelected = idx === selectedOption;

              let style =
                "bg-[#171412] border-[#A88952]/35 hover:border-amber-500 text-[#F3ECE1]";
              if (isEliminated) {
                style =
                  "bg-[#0D0C0B]/40 border-[#A88952]/10 text-[#E8DCC4]/25 line-through";
              } else if (selectedOption !== null) {
                if (isCorrect) {
                  style = "bg-emerald-950/80 border-emerald-400 text-emerald-100";
                } else if (isSelected) {
                  style = "bg-red-950/80 border-red-500 text-red-100";
                } else {
                  style = "bg-[#171412]/50 border-[#A88952]/15 text-[#E8DCC4]/45";
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={isEliminated || selectedOption !== null}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex items-center gap-3 text-left rounded-xl p-4 border transition-all ${
                    !isEliminated && selectedOption === null
                      ? "cursor-pointer"
                      : "cursor-default"
                  } ${style}`}
                >
                  <span className="w-7 h-7 rounded-md bg-[#0D0C0B]/60 border border-current/25 flex items-center justify-center text-xs font-typewriter font-bold shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm sm:text-base font-medium">{option}</span>
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="parchment-note rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-typewriter uppercase tracking-wider font-bold text-[#991B1B]">
                  {selectedOption === currentQuestion.correctIndex
                    ? "¡Acierto confirmado!"
                    : "Nota del Diario"}
                </p>
                <p className="text-sm text-[#1f1a16]">
                  {currentQuestion.explanation}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-lg bg-[#1f1a16] hover:bg-[#0D0C0B] text-[#E8DCC4] font-bold text-sm shrink-0 cursor-pointer transition-colors"
              >
                {currentIndex + 1 >= questions.length ? "Ver resultado" : "Siguiente"}
              </button>
            </div>
          )}
        </section>
      )}

      {phase === "summary" && (
        <section className="journal-card rounded-2xl p-6 sm:p-8 text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
            <Trophy className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-3xl font-bold text-[#F3ECE1]">
              Ronda completada
            </h2>
            <p className="text-sm text-[#E8DCC4]/75 font-typewriter">
              {correctCount >= questions.length - 1
                ? "Nivel Hombre de Letras. Bobby estaría orgulloso."
                : correctCount >= Math.ceil(questions.length / 2)
                  ? "Buen trabajo en la biblioteca del Búnker."
                  : "Toca releer el Diario de John un par de noches."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/30 p-4">
              <div className="text-2xl font-display font-bold text-amber-400">
                +{score}
              </div>
              <div className="text-[11px] text-[#E8DCC4]/60">Puntos ganados</div>
            </div>
            <div className="rounded-xl bg-[#0D0C0B]/80 border border-[#A88952]/30 p-4">
              <div className="text-2xl font-display font-bold text-emerald-400">
                {correctCount}/{questions.length}
              </div>
              <div className="text-[11px] text-[#E8DCC4]/60">Aciertos</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPhase("setup")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-sm cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Otra ronda
            </button>
            <Link
              href="/juegos/encrucijada"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#991B1B] hover:bg-red-700 text-[#F3ECE1] font-bold text-sm transition-colors"
            >
              Doble o nada con Crowley
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
