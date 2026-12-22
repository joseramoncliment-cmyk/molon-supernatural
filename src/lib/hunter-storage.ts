import type { HunterProfile, HunterRank } from "@/data/types";

const STORAGE_KEY = "molon-supernatural:hunter-profile:v1";
export const PROFILE_EVENT = "hunter-profile-updated";

export const DEFAULT_PROFILE: HunterProfile = {
  points: 0,
  gamesPlayed: 0,
  bestMaleteroStreak: 0,
  bestTriviaScore: 0,
  dealsWon: 0,
  dealsLost: 0,
  parejasWon: 0,
  bestGrimorioScore: 0,
};

export const HUNTER_RANKS: HunterRank[] = [
  {
    name: "Novato de Carretera",
    minPoints: 0,
    nextMinPoints: 250,
    tagline: "Acabas de abrir el Diario de John por primera vez.",
  },
  {
    name: "Cazador",
    minPoints: 250,
    nextMinPoints: 600,
    tagline: "Ya llevas sal gorda en los bolsillos y una placa falsa.",
  },
  {
    name: "Hombre de Letras",
    minPoints: 600,
    nextMinPoints: 1200,
    tagline: "Dominas los grimorios, los sigilos y el Búnker de Kansas.",
  },
  {
    name: "Leyenda Winchester",
    minPoints: 1200,
    nextMinPoints: null,
    tagline: "Ni Lucifer ni Crowley quieren cruzarse contigo.",
  },
];

export function getHunterRank(points: number): HunterRank {
  for (let i = HUNTER_RANKS.length - 1; i >= 0; i--) {
    if (points >= HUNTER_RANKS[i].minPoints) {
      return HUNTER_RANKS[i];
    }
  }
  return HUNTER_RANKS[0];
}

export function loadHunterProfile(): HunterProfile {
  if (typeof window === "undefined") return { ...DEFAULT_PROFILE };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROFILE };
    const parsed = JSON.parse(raw) as Partial<HunterProfile>;
    return {
      points: typeof parsed.points === "number" ? Math.max(0, Math.floor(parsed.points)) : 0,
      gamesPlayed: typeof parsed.gamesPlayed === "number" ? parsed.gamesPlayed : 0,
      bestMaleteroStreak:
        typeof parsed.bestMaleteroStreak === "number" ? parsed.bestMaleteroStreak : 0,
      bestTriviaScore: typeof parsed.bestTriviaScore === "number" ? parsed.bestTriviaScore : 0,
      dealsWon: typeof parsed.dealsWon === "number" ? parsed.dealsWon : 0,
      dealsLost: typeof parsed.dealsLost === "number" ? parsed.dealsLost : 0,
      parejasWon: typeof parsed.parejasWon === "number" ? parsed.parejasWon : 0,
      bestGrimorioScore:
        typeof parsed.bestGrimorioScore === "number" ? parsed.bestGrimorioScore : 0,
    };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

export function saveHunterProfile(profile: HunterProfile): HunterProfile {
  const safe: HunterProfile = {
    ...profile,
    points: Math.max(0, Math.floor(profile.points)),
  };
  cachedProfile = safe;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
      window.dispatchEvent(new CustomEvent(PROFILE_EVENT, { detail: safe }));
    } catch {
      // Ignore storage quota errors
    }
  }
  return safe;
}

let cachedProfile: HunterProfile | null = null;

export function getHunterProfileSnapshot(): HunterProfile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  if (cachedProfile === null) {
    cachedProfile = loadHunterProfile();
  }
  return cachedProfile;
}

export function getServerHunterProfileSnapshot(): HunterProfile {
  return DEFAULT_PROFILE;
}

export function subscribeHunterProfile(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => {
    cachedProfile = loadHunterProfile();
    callback();
  };
  window.addEventListener(PROFILE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(PROFILE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function updateHunterProfile(
  updater: (prev: HunterProfile) => HunterProfile,
): HunterProfile {
  const current = loadHunterProfile();
  const next = updater(current);
  return saveHunterProfile(next);
}
