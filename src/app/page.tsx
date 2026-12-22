import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Crosshair,
  Disc3,
  Flame,
  Layers,
  Sparkles,
} from "lucide-react";
import { HunterProfileCard } from "@/components/HunterProfileCard";
import { ImpalaSunsetArt } from "@/components/ImpalaSunsetArt";
import { PlayCarryOnButton } from "@/components/PlayCarryOnButton";
import { ReplayIntroButton } from "@/components/ReplayIntroButton";
import { RoadSoFarIntro } from "@/components/RoadSoFarIntro";
import { SigilArt } from "@/components/SigilArt";
import { SIGILS } from "@/data/sigils";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <RoadSoFarIntro />

      {/* Hero */}
      <section className="space-y-6 pt-1 sm:pt-4">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#A88952]/40 bg-[#171412]/80 text-xs font-typewriter text-[#E8DCC4] tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            El camino hasta aquí · Edición PoC 2
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-wide text-[#F3ECE1] leading-tight">
            Molón <span className="text-amber-500">Supernatural</span>
          </h1>

          <p className="font-typewriter text-base sm:text-lg text-amber-300/95 max-w-xl mx-auto">
            «Salvar personas, cazar monstruos, el negocio familiar.»
          </p>
        </div>

        {/* Framed Impala '67 Sunset Centerpiece */}
        <div className="ward-card journal-card rounded-2xl p-2 sm:p-3 border-[#A88952]/45 shadow-[0_18px_50px_rgba(0,0,0,0.65)]">
          <div className="relative rounded-xl overflow-hidden border border-[#A88952]/30">
            <ImpalaSunsetArt />

            {/* Subtle Protective Corner Sigils */}
            <div className="pointer-events-none absolute top-3 left-3 text-amber-300/55 animate-sigil-pulse">
              <SigilArt id="anti-posesion" className="w-7 h-7 sm:w-9 sm:h-9" />
            </div>
            <div className="pointer-events-none absolute top-3 right-3 text-amber-300/55 animate-sigil-pulse">
              <SigilArt id="hombres-de-letras" className="w-7 h-7 sm:w-9 sm:h-9" />
            </div>

            {/* Bottom overlay caption */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090807]/95 via-[#090807]/55 to-transparent px-4 py-3 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <p className="font-typewriter text-[11px] sm:text-xs text-[#E8DCC4]/90 tracking-widest uppercase">
                Chevrolet Impala &apos;67 · Matrícula KAZ 2Y5 · Rumbo al atardecer
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/juegos/maletero"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-xs sm:text-sm transition-colors shadow-lg shadow-amber-900/40"
                >
                  <Crosshair className="w-4 h-4" />
                  Abrir el Maletero
                </Link>
                <Link
                  href="/juegos/trivial"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#221D19]/95 hover:bg-[#2c2520] text-[#F3ECE1] border border-[#A88952]/45 font-semibold text-xs sm:text-sm transition-colors"
                >
                  <BrainCircuit className="w-4 h-4 text-[#38BDF8]" />
                  Trivial del Cazador
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Carry On Classic Rock Cassette Strip */}
        <div className="journal-card rounded-xl px-4 py-3 sm:px-6 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-[#A88952]/35">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-amber-600/15 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Disc3 className="w-5 h-5 animate-spin [animation-duration:9s]" />
            </div>
            <div className="flex items-end gap-0.5 h-5 shrink-0" aria-hidden="true">
              <span className="w-1 h-full bg-amber-400 rounded-sm animate-eq-bar" />
              <span
                className="w-1 h-full bg-amber-500 rounded-sm animate-eq-bar"
                style={{ animationDelay: "180ms" }}
              />
              <span
                className="w-1 h-full bg-red-500 rounded-sm animate-eq-bar"
                style={{ animationDelay: "360ms" }}
              />
              <span
                className="w-1 h-full bg-amber-400 rounded-sm animate-eq-bar"
                style={{ animationDelay: "520ms" }}
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-xs sm:text-sm font-bold tracking-wider text-amber-400 truncate">
                ♪ CARRY ON, WAYWARD SON — Kansas
              </p>
              <p className="font-typewriter text-[11px] text-[#E8DCC4]/75 truncate">
                «Sigue adelante, hijo descarriado» · Cinta favorita del Impala
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <PlayCarryOnButton />
            <ReplayIntroButton />
          </div>
        </div>
      </section>

      {/* Hunter Profile */}
      <HunterProfileCard />

      {/* Cartel v1 Grid */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4 border-b border-[#A88952]/25 pb-3">
          <div>
            <h2 className="font-display text-2xl text-[#F3ECE1] font-bold">
              Cartel de Juegos v1
            </h2>
            <p className="text-xs sm:text-sm text-[#E8DCC4]/65 font-typewriter">
              Todos los expedientes del Búnker abiertos y jugables
            </p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-typewriter">
            5 jugables · Cartel v1 completo
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Game 1: Maletero Winchester */}
          <Link
            href="/juegos/maletero"
            className="ward-card journal-card group rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-amber-500/70 hover:-translate-y-0.5"
          >
            <div className="pointer-events-none absolute -right-6 -bottom-6 text-amber-500/[0.06] group-hover:text-amber-500/[0.12] transition-colors">
              <SigilArt id="anti-posesion" className="w-36 h-36" />
            </div>
            <div className="relative space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-lg bg-amber-600/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <Crosshair className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-typewriter uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                  Jugable · PoC 1
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#F3ECE1] group-hover:text-amber-400 transition-colors">
                El Maletero Winchester
              </h3>
              <p className="text-sm text-[#E8DCC4]/75 leading-relaxed">
                Suena la alerta EMF. Tienes pocos segundos para identificar a la
                criatura y sacar el arma o ritual exacto del maletero de{" "}
                <em className="text-[#E8DCC4]">Baby</em> antes de que ataque.
              </p>
            </div>
            <div className="relative flex items-center justify-between text-xs pt-3 border-t border-[#A88952]/15">
              <span className="font-typewriter text-[#A88952]">
                3 vidas · Contrarreloj · 14 criaturas
              </span>
              <span className="inline-flex items-center gap-1 text-amber-400 font-semibold group-hover:translate-x-1 transition-transform">
                Jugar <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* Game 2: Trivial del Cazador */}
          <Link
            href="/juegos/trivial"
            className="ward-card journal-card group rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-[#38BDF8]/70 hover:-translate-y-0.5"
          >
            <div className="pointer-events-none absolute -right-6 -bottom-6 text-[#38BDF8]/[0.06] group-hover:text-[#38BDF8]/[0.12] transition-colors">
              <SigilArt id="hombres-de-letras" className="w-36 h-36" />
            </div>
            <div className="relative space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-typewriter uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                  Jugable · PoC 1
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#F3ECE1] group-hover:text-[#38BDF8] transition-colors">
                Trivial del Cazador
              </h3>
              <p className="text-sm text-[#E8DCC4]/75 leading-relaxed">
                Cinco categorías (Bestiario, Episodios, Citas, Arsenal y Rock
                Clásico) con los comodines de{" "}
                <strong className="text-[#E8DCC4]">Llamar a Bobby</strong> (50/50)
                y <strong className="text-[#E8DCC4]">Pista de Castiel</strong>.
              </p>
            </div>
            <div className="relative flex items-center justify-between text-xs pt-3 border-t border-[#A88952]/15">
              <span className="font-typewriter text-[#A88952]">
                25 preguntas · 5 categorías
              </span>
              <span className="inline-flex items-center gap-1 text-[#38BDF8] font-semibold group-hover:translate-x-1 transition-transform">
                Jugar <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* Game 3: Parejas del Bestiario (PoC 2) */}
          <Link
            href="/juegos/parejas"
            className="ward-card journal-card group rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-amber-500/70 hover:-translate-y-0.5"
          >
            <div className="pointer-events-none absolute -right-6 -bottom-6 text-[#A88952]/[0.08] group-hover:text-amber-500/[0.14] transition-colors">
              <SigilArt id="sello-salomon" className="w-36 h-36" />
            </div>
            <div className="relative space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-lg bg-amber-600/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-typewriter uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                  Jugable · PoC 2
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#F3ECE1] group-hover:text-amber-400 transition-colors">
                Parejas del Bestiario
              </h3>
              <p className="text-sm text-[#E8DCC4]/75 leading-relaxed">
                Memory lógico de asociación: empareja cada{" "}
                <em className="text-[#E8DCC4]">Criatura ↔ Debilidad</em>,{" "}
                <em className="text-[#E8DCC4]">Personaje ↔ Reliquia</em> o{" "}
                <em className="text-[#E8DCC4]">Sigilo ↔ Protección</em> en un
                tablero de 12 cartas.
              </p>
            </div>
            <div className="relative flex items-center justify-between text-xs pt-3 border-t border-[#A88952]/15">
              <span className="font-typewriter text-[#A88952]">
                3 mazos · 18 parejas lógicas
              </span>
              <span className="inline-flex items-center gap-1 text-amber-400 font-semibold group-hover:translate-x-1 transition-transform">
                Jugar <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* Game 4: El Grimorio (PoC 2) */}
          <Link
            href="/juegos/grimorio"
            className="ward-card journal-card group rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-[#38BDF8]/70 hover:-translate-y-0.5"
          >
            <div className="pointer-events-none absolute -right-6 -bottom-6 text-[#38BDF8]/[0.08] group-hover:text-[#38BDF8]/[0.14] transition-colors">
              <SigilArt id="destierro-angelical" className="w-36 h-36" />
            </div>
            <div className="relative space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-typewriter uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                  Jugable · PoC 2
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#F3ECE1] group-hover:text-[#38BDF8] transition-colors">
                El Grimorio (Identifica la Pista)
              </h3>
              <p className="text-sm text-[#E8DCC4]/75 leading-relaxed">
                Descifra sigilos y trampas con enfoque progresivo y pistas del
                Diario de John. Diez símbolos SVG originales por descubrir:
              </p>
              <div className="flex items-center gap-3.5 pt-1 text-[#A88952]">
                <SigilArt id="anti-posesion" className="w-8 h-8" />
                <SigilArt id="trampa-diablo" className="w-8 h-8 text-red-400/85" />
                <SigilArt id="sigilo-enoquiano" className="w-8 h-8 text-[#38BDF8]/85" />
                <SigilArt id="marca-de-cain" className="w-8 h-8 text-red-500/85" />
                <SigilArt id="puerta-infierno" className="w-8 h-8 text-amber-400/85" />
              </div>
            </div>
            <div className="relative flex items-center justify-between text-xs pt-3 border-t border-[#A88952]/15">
              <span className="font-typewriter text-[#A88952]">
                10 sigilos SVG · 3 niveles de pista
              </span>
              <span className="inline-flex items-center gap-1 text-[#38BDF8] font-semibold group-hover:translate-x-1 transition-transform">
                Jugar <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Círculo de Protección del Búnker */}
      <section className="journal-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="text-center space-y-1">
          <p className="text-[11px] font-typewriter uppercase tracking-[0.25em] text-[#A88952]">
            Sal y Símbolos Sagrados · 10 Sigilos
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3ECE1]">
            Círculo de Protección del Búnker
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {SIGILS.map((sigil) => {
            const colorClass =
              sigil.id === "trampa-diablo" ||
              sigil.id === "marca-de-cain" ||
              sigil.id === "puerta-infierno"
                ? "text-red-400"
                : sigil.id === "destierro-angelical" ||
                    sigil.id === "sigilo-enoquiano"
                  ? "text-[#38BDF8]"
                  : "text-amber-400";
            return (
              <div
                key={sigil.id}
                title={sigil.purpose}
                className="rounded-xl bg-[#0D0C0B]/70 border border-[#A88952]/25 hover:border-amber-500/60 p-3.5 text-center space-y-2 transition-colors group"
              >
                <div className={`mx-auto w-11 h-11 ${colorClass} group-hover:scale-110 transition-transform animate-sigil-pulse`}>
                  <SigilArt id={sigil.id} className="w-11 h-11" />
                </div>
                <p className="font-display text-xs font-bold text-[#F3ECE1] leading-tight">
                  {sigil.name}
                </p>
                <p className="text-[10px] font-typewriter text-[#E8DCC4]/60 leading-snug line-clamp-2">
                  {sigil.purpose}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Banner: Pacto en la Encrucijada */}
      <section className="ward-card relative overflow-hidden rounded-2xl border border-red-800/60 bg-gradient-to-br from-[#2a0c0c] via-[#1a0d0b] to-[#171412] p-6 sm:p-8 shadow-2xl">
        <div className="absolute -right-8 -top-8 opacity-15 text-red-500 pointer-events-none animate-sigil-pulse">
          <SigilArt id="trampa-diablo" className="w-48 h-48" />
        </div>
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-red-400 font-typewriter">
              <Flame className="w-3.5 h-3.5" />
              Extra Transversal · Doble o Nada
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F3ECE1]">
              Pacto en la Encrucijada
            </h2>
            <p className="text-sm sm:text-base text-[#E8DCC4]/80 font-typewriter">
              &ldquo;Hola, muchachos.&rdquo; — Crowley te espera a medianoche.
              Apuesta tus puntos de caza a una pregunta de nivel{" "}
              <span className="text-red-400 font-bold">INFERNAL</span>: si
              aciertas, doblas la apuesta. Si fallas, te quedas sin ella.
            </p>
          </div>
          <Link
            href="/juegos/encrucijada"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#991B1B] hover:bg-red-700 text-[#F3ECE1] font-bold text-sm border border-red-400/40 transition-colors shrink-0 shadow-lg shadow-red-950/60"
          >
            Sellar el Pacto
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
