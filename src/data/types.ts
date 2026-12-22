export type WeaponId =
  | "sal-y-mechero"
  | "machete"
  | "plata"
  | "cuchillo-ruby"
  | "espada-angel"
  | "el-colt"
  | "borax"
  | "fuego"
  | "cuchillo-cordero"
  | "agua-bendita"
  | "escopeta-sal"
  | "daga-bronce";

export interface Weapon {
  id: WeaponId;
  name: string;
  shortDesc: string;
  tag: string;
}

export interface Creature {
  id: string;
  name: string;
  correctWeaponId: WeaponId;
  emfLevel: 1 | 2 | 3 | 4 | 5;
  clues: string[];
  loreNote: string;
}

export type TriviaCategory =
  | "bestiario"
  | "episodios"
  | "citas"
  | "arsenal"
  | "rock";

export type TriviaDifficulty = "cazador" | "veterano" | "infernal";

export interface TriviaQuestion {
  id: string;
  category: TriviaCategory;
  difficulty: TriviaDifficulty;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  castielHint: string;
  explanation: string;
}

export type SigilId =
  | "anti-posesion"
  | "trampa-diablo"
  | "hombres-de-letras"
  | "marca-de-cain"
  | "destierro-angelical"
  | "sello-salomon"
  | "sigilo-enoquiano"
  | "circulo-sal"
  | "puerta-infierno"
  | "marca-tulpa";

export interface Sigil {
  id: SigilId;
  name: string;
  purpose: string;
  loreNote: string;
}

export type PairDeckId = "bestiario" | "personajes" | "sigilos";

export interface LogicalPair {
  id: string;
  deck: PairDeckId;
  leftLabel: string;
  leftTag: string;
  rightLabel: string;
  rightTag: string;
  sigilId?: SigilId;
  loreNote: string;
}

export interface HunterProfile {
  points: number;
  gamesPlayed: number;
  bestMaleteroStreak: number;
  bestTriviaScore: number;
  dealsWon: number;
  dealsLost: number;
  parejasWon: number;
  bestGrimorioScore: number;
}

export interface HunterRank {
  name: string;
  minPoints: number;
  nextMinPoints: number | null;
  tagline: string;
}
