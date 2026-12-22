const SFX_STORAGE_KEY = "molon-supernatural:sfx-enabled";
const SFX_EVENT = "hunter-sfx-updated";

let cachedEnabled: boolean | null = null;
let audioCtx: AudioContext | null = null;

function readSfxEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const raw = window.localStorage.getItem(SFX_STORAGE_KEY);
    if (raw === null) return true;
    return raw === "1";
  } catch {
    return true;
  }
}

export function getSfxEnabledSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  if (cachedEnabled === null) {
    cachedEnabled = readSfxEnabled();
  }
  return cachedEnabled;
}

export function getServerSfxEnabledSnapshot(): boolean {
  return true;
}

export function subscribeSfxEnabled(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => {
    cachedEnabled = readSfxEnabled();
    callback();
  };
  window.addEventListener(SFX_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(SFX_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function toggleSfxEnabled(): boolean {
  const next = !getSfxEnabledSnapshot();
  cachedEnabled = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SFX_STORAGE_KEY, next ? "1" : "0");
      window.dispatchEvent(new CustomEvent(SFX_EVENT, { detail: next }));
    } catch {
      // Ignore storage errors
    }
  }
  if (next) {
    playTone(523.25, 0.08, "triangle", 0.08);
  }
  return next;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined" || !getSfxEnabledSnapshot()) return null;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = "sine",
  gainPeak = 0.1,
  delay = 0,
  endFrequency?: number,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    if (endFrequency !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFrequency),
        start + duration,
      );
    }
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch {
    // Ignore audio synthesis errors
  }
}

export function playTrunkOpen(): void {
  // Metallic latch click + deep trunk thud
  playTone(980, 0.05, "square", 0.05, 0, 420);
  playTone(135, 0.18, "triangle", 0.16, 0.04, 48);
}

export function playEmfBeep(level: number): void {
  const pulses = Math.max(1, Math.min(5, Math.round(level)));
  const freq = 920 + pulses * 120;
  for (let i = 0; i < pulses; i++) {
    playTone(freq, 0.045, "square", 0.032, i * 0.07);
  }
}

export function playCazadoHit(): void {
  // Stamp thump + warm rising power chord
  playTone(120, 0.14, "triangle", 0.18, 0, 52);
  playTone(220, 0.24, "sawtooth", 0.05, 0.05);
  playTone(329.63, 0.26, "sawtooth", 0.05, 0.08);
  playTone(440, 0.34, "triangle", 0.07, 0.11);
}

export function playEmfFail(): void {
  // Short static-like buzz + descending warning
  playTone(190, 0.16, "sawtooth", 0.09, 0, 110);
  playTone(145, 0.26, "square", 0.06, 0.1, 72);
}

export function playTriviaCorrect(): void {
  playTone(523.25, 0.12, "triangle", 0.09, 0);
  playTone(659.25, 0.22, "triangle", 0.1, 0.09);
}

export function playTriviaWrong(): void {
  playTone(185, 0.18, "sawtooth", 0.07, 0, 130);
  playTone(140, 0.24, "sawtooth", 0.06, 0.12, 95);
}

export function playCrossroadsDeal(won: boolean): void {
  if (won) {
    // Triumphant classic chord
    playTone(261.63, 0.36, "triangle", 0.09, 0);
    playTone(329.63, 0.36, "triangle", 0.08, 0.06);
    playTone(392.0, 0.42, "triangle", 0.09, 0.12);
    playTone(523.25, 0.52, "sawtooth", 0.05, 0.18);
  } else {
    // Ominous low tritone
    playTone(110, 0.65, "sawtooth", 0.09, 0, 92);
    playTone(155.56, 0.65, "sawtooth", 0.07, 0.05, 138);
  }
}

export function playRoadRiff(): void {
  // Short 70s classic-rock style power-chord lick
  const notes: Array<[number, number, number]> = [
    [220, 0.0, 0.16], // A3
    [261.63, 0.16, 0.16], // C4
    [293.66, 0.32, 0.16], // D4
    [329.63, 0.48, 0.28], // E4
    [293.66, 0.78, 0.16], // D4
    [220, 0.94, 0.42], // A3
  ];
  for (const [freq, delay, dur] of notes) {
    playTone(freq, dur, "sawtooth", 0.045, delay);
    playTone(freq * 1.5, dur, "triangle", 0.03, delay);
  }
}
