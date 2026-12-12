"use client";

import { useSyncExternalStore } from "react";

/**
 * All site sounds are generated with the Web Audio API: no audio files.
 * Sound starts off and only turns on when the visitor asks for it, and the
 * choice is remembered in localStorage.
 */

const KEY = "kiptech-sound";
const listeners = new Set<() => void>();
let enabled = false;
let loaded = false;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let roll: { gain: GainNode; filter: BiquadFilterNode } | null = null;

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  enabled = window.localStorage.getItem(KEY) === "on";
}

function audio() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(freq: number, { at = 0, dur = 0.12, type = "sine" as OscillatorType, vol = 0.18, slide = 0 } = {}) {
  const c = audio();
  if (!c || !master || !enabled) return;
  const t = c.currentTime + at;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function ensureRoll() {
  const c = audio();
  if (!c || !master || roll) return;
  // Looping brown-ish noise through a low-pass filter: a soft rumble.
  const buffer = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = last * 3.5;
  }
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = c.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 300;
  const gain = c.createGain();
  gain.gain.value = 0;
  src.connect(filter).connect(gain).connect(master);
  src.start();
  roll = { gain, filter };
}

export const sound = {
  isEnabled() {
    load();
    return enabled;
  },
  setEnabled(on: boolean) {
    load();
    enabled = on;
    window.localStorage.setItem(KEY, on ? "on" : "off");
    if (on) {
      audio();
      tone(660, { dur: 0.1, vol: 0.12 });
      tone(990, { at: 0.07, dur: 0.14, vol: 0.1 });
    } else if (roll && ctx) {
      roll.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    }
    listeners.forEach((l) => l());
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },

  /** Keyboard tick for the terminal. */
  tick() {
    tone(1800 + Math.random() * 600, { dur: 0.03, type: "square", vol: 0.025 });
  },
  /** Soft UI click. */
  click() {
    tone(520, { dur: 0.06, type: "triangle", vol: 0.08, slide: 1.5 });
  },
  /** Coin pickup: a little rising arpeggio that climbs with each coin. */
  coin(n: number) {
    const base = [523, 587, 659, 784, 880][Math.min(Math.max(n - 1, 0), 4)];
    tone(base, { dur: 0.12, type: "triangle", vol: 0.14 });
    tone(base * 1.5, { at: 0.06, dur: 0.2, type: "sine", vol: 0.12 });
  },
  /** A tile snapping into the road. */
  clack() {
    tone(1300 + Math.random() * 300, { dur: 0.045, type: "triangle", vol: 0.05, slide: 0.6 });
  },
  /** The marble springing through a gate. */
  boing() {
    tone(220, { dur: 0.28, type: "sine", vol: 0.14, slide: 2.2 });
  },
  /** A heavier landing, 0 → 1. */
  thud(strength: number) {
    tone(120, { dur: 0.14, type: "sine", vol: 0.12 * strength, slide: 0.5 });
  },
  /** Mascot pop-in. */
  pop() {
    tone(320, { dur: 0.16, type: "sine", vol: 0.16, slide: 2.4 });
  },
  /** Called every frame with how fast the marble is moving (road units per second). */
  setRoll(speed: number) {
    if (!enabled || !ctx) return;
    ensureRoll();
    if (!roll) return;
    const s = Math.min(speed * 18, 1);
    roll.gain.gain.setTargetAtTime(s * 0.35, ctx.currentTime, 0.08);
    roll.filter.frequency.setTargetAtTime(200 + s * 500, ctx.currentTime, 0.08);
  },
};

export function useSoundEnabled() {
  return useSyncExternalStore(sound.subscribe, sound.isEnabled, () => false);
}
