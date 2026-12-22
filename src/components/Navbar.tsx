"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Shield, Volume2, VolumeX } from "lucide-react";
import { SigilArt } from "@/components/SigilArt";
import {
  getSfxEnabledSnapshot,
  getServerSfxEnabledSnapshot,
  subscribeSfxEnabled,
  toggleSfxEnabled,
} from "@/lib/hunter-audio";
import {
  getHunterProfileSnapshot,
  getHunterRank,
  getServerHunterProfileSnapshot,
  subscribeHunterProfile,
} from "@/lib/hunter-storage";

const NAV_LINKS = [
  { href: "/", label: "Diario" },
  { href: "/juegos/maletero", label: "Maletero" },
  { href: "/juegos/trivial", label: "Trivial" },
  { href: "/juegos/parejas", label: "Parejas" },
  { href: "/juegos/grimorio", label: "Grimorio" },
  { href: "/juegos/encrucijada", label: "Encrucijada" },
];

export function Navbar() {
  const pathname = usePathname();
  const profile = useSyncExternalStore(
    subscribeHunterProfile,
    getHunterProfileSnapshot,
    getServerHunterProfileSnapshot,
  );
  const sfxEnabled = useSyncExternalStore(
    subscribeSfxEnabled,
    getSfxEnabledSnapshot,
    getServerSfxEnabledSnapshot,
  );

  const rank = getHunterRank(profile.points);

  return (
    <header className="sticky top-0 z-40 border-b border-[#A88952]/25 bg-[#0D0C0B]/92 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#F3ECE1] hover:text-amber-500 transition-colors shrink-0"
        >
          <SigilArt id="anti-posesion" className="w-8 h-8 text-[#D97706]" />
          <div className="leading-tight">
            <span className="font-display font-bold text-sm sm:text-base tracking-wider block">
              MOLÓN SUPERNATURAL
            </span>
            <span className="hidden sm:block text-[10px] font-typewriter text-[#A88952] tracking-widest uppercase">
              Juegos Reunidos Winchester
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#221D19] text-amber-400 border border-[#A88952]/40"
                    : "text-[#E8DCC4]/75 hover:text-[#F3ECE1] hover:bg-[#171412]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => toggleSfxEnabled()}
            title={sfxEnabled ? "Silenciar efectos" : "Activar efectos"}
            aria-label={sfxEnabled ? "Silenciar efectos de sonido" : "Activar efectos de sonido"}
            className="w-8 h-8 rounded-full bg-[#171412] border border-[#A88952]/35 hover:border-amber-400 flex items-center justify-center text-[#E8DCC4]/80 hover:text-amber-400 transition-colors cursor-pointer"
          >
            {sfxEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#E8DCC4]/45" />
            )}
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#171412] border border-[#A88952]/35 text-xs">
            <Shield className="w-3.5 h-3.5 text-[#D97706]" />
            <span className="hidden sm:inline text-[#E8DCC4]/80 font-medium">
              {rank.name}
            </span>
            <span className="text-[#A88952] hidden sm:inline">·</span>
            <span className="font-typewriter font-bold text-amber-400">
              {profile.points} pts
            </span>
          </div>
        </div>
      </div>

      <nav className="md:hidden flex flex-wrap items-center justify-center gap-1 border-t border-[#A88952]/15 px-2 py-1.5 bg-[#171412]/90">
        {NAV_LINKS.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`px-2 py-1 rounded text-[11px] font-medium ${
                active ? "text-amber-400 bg-[#221D19]" : "text-[#E8DCC4]/70"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
