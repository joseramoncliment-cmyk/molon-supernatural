import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Crosshair,
  Flame,
  Layers,
  Lock,
  Sparkles,
} from "lucide-react";
import { HunterProfileCard } from "@/components/HunterProfileCard";
import { SigilArt } from "@/components/SigilArt";

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="text-center max-w-3xl mx-auto pt-2 sm:pt-6 space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#A88952]/40 bg-[#171412]/80 text-xs font-typewriter text-[#E8DCC4] tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
          Diario del Cazador · Edición PoC 1
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-wide text-[#F3ECE1] leading-tight">
          Molón <span className="text-amber-500">Supernatural</span>
        </h1>

        <p className="font-typewriter text-base sm:text-lg text-[#E8DCC4]/85 max-w-xl mx-auto">
          &ldquo;Saving people, hunting things, the family business.&rdquo;
        </p>
        <p className="text-sm sm:text-base text-[#E8DCC4]/70 max-w-2xl mx-auto">
          Reúne tus mejores armas, afina el medidor EMF y demuestra cuánto sabes
          de Sam, Dean, Castiel, Crowley y los 327 episodios en carretera.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/juegos/maletero"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D97706] hover:bg-amber-500 text-[#0D0C0B] font-bold text-sm transition-colors shadow-lg shadow-amber-900/30"
          >
            <Crosshair className="w-4 h-4" />
            Abrir el Maletero
          </Link>
          <Link
            href="/juegos/trivial"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#221D19] hover:bg-[#2c2520] text-[#F3ECE1] border border-[#A88952]/45 font-semibold text-sm transition-colors"
          >
            <BrainCircuit className="w-4 h-4 text-[#38BDF8]" />
            Trivial del Cazador
          </Link>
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
              Expedientes abiertos y próximas cazas del Búnker
            </p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded bg-[#221D19] border border-[#A88952]/30 text-amber-400 font-typewriter">
            3 jugables · 2 en PoC 2
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Game 1: Maletero Winchester */}
          <Link
            href="/juegos/maletero"
            className="journal-card group rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-amber-500/60 transition-all hover:-translate-y-0.5"
          >
            <div className="space-y-3">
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
            <div className="flex items-center justify-between text-xs pt-3 border-t border-[#A88952]/15">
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
            className="journal-card group rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-[#38BDF8]/60 transition-all hover:-translate-y-0.5"
          >
            <div className="space-y-3">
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
            <div className="flex items-center justify-between text-xs pt-3 border-t border-[#A88952]/15">
              <span className="font-typewriter text-[#A88952]">
                25 preguntas · 5 categorías
              </span>
              <span className="inline-flex items-center gap-1 text-[#38BDF8] font-semibold group-hover:translate-x-1 transition-transform">
                Jugar <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* Game 3: Parejas del Bestiario (PoC 2) */}
          <div className="journal-card rounded-xl p-6 flex flex-col justify-between gap-5 opacity-80">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-lg bg-[#A88952]/15 border border-[#A88952]/35 flex items-center justify-center text-[#A88952]">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-typewriter uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0D0C0B] text-[#E8DCC4]/60 border border-[#A88952]/25">
                  <Lock className="w-3 h-3" /> Próximamente · PoC 2
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#F3ECE1]">
                Parejas del Bestiario
              </h3>
              <p className="text-sm text-[#E8DCC4]/65 leading-relaxed">
                Memory lógico de asociación: empareja cada{" "}
                <em className="text-[#E8DCC4]/85">Criatura ↔ Debilidad</em>,{" "}
                <em className="text-[#E8DCC4]/85">Personaje ↔ Reliquia</em> o{" "}
                <em className="text-[#E8DCC4]/85">Símbolo ↔ Efecto</em> antes de
                quedarte sin turnos.
              </p>
            </div>
            <div className="text-xs font-typewriter text-[#A88952]/70 pt-3 border-t border-[#A88952]/15">
              En diseño · Usa la misma base de datos del Bestiario
            </div>
          </div>

          {/* Game 4: El Grimorio (PoC 2) */}
          <div className="journal-card rounded-xl p-6 flex flex-col justify-between gap-5 opacity-80">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-lg bg-[#A88952]/15 border border-[#A88952]/35 flex items-center justify-center text-[#A88952]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-typewriter uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0D0C0B] text-[#E8DCC4]/60 border border-[#A88952]/25">
                  <Lock className="w-3 h-3" /> Próximamente · PoC 2
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#F3ECE1]">
                El Grimorio (Identifica la Pista)
              </h3>
              <p className="text-sm text-[#E8DCC4]/65 leading-relaxed">
                Reconoce sigilos, trampas y bocetos estilo Diario de John con
                pistas progresivas. Aquí un adelanto de nuestros SVG originales:
              </p>
              <div className="flex items-center gap-4 pt-1 text-[#A88952]">
                <SigilArt id="anti-posesion" className="w-9 h-9" />
                <SigilArt id="trampa-diablo" className="w-9 h-9 text-red-400/80" />
                <SigilArt id="hombres-de-letras" className="w-9 h-9 text-amber-400/80" />
                <SigilArt id="marca-de-cain" className="w-9 h-9 text-red-500/80" />
                <SigilArt id="destierro-angelical" className="w-9 h-9 text-[#38BDF8]/80" />
              </div>
            </div>
            <div className="text-xs font-typewriter text-[#A88952]/70 pt-3 border-t border-[#A88952]/15">
              Arte SVG 100% original · Libre de copyright
            </div>
          </div>
        </div>
      </section>

      {/* Banner: Pacto en la Encrucijada */}
      <section className="relative overflow-hidden rounded-2xl border border-red-800/60 bg-gradient-to-br from-[#2a0c0c] via-[#1a0d0b] to-[#171412] p-6 sm:p-8 shadow-2xl">
        <div className="absolute -right-8 -top-8 opacity-10 text-red-500 pointer-events-none">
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
              &ldquo;Hello, boys.&rdquo; — Crowley te espera a medianoche.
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
