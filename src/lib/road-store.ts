"use client";

import { useSyncExternalStore } from "react";
import { stations } from "@/lib/constants";

/**
 * Tiny shared state between the page (DOM) and the 3D road scene.
 * The scene reads it every frame without re-rendering; React components
 * subscribe through `useRoadState`.
 */

export type StationId = (typeof stations)[number]["id"];

/** Where each station starts, as a fraction of the road (0 → 1). */
export type RoadLayout = Record<StationId, number>;

type RoadState = {
  station: StationId;
  /** How far along the road the marble is, 0 → 1. */
  progress: number;
  /** Coins (products) the marble has rolled over. */
  coins: number;
  layout: RoadLayout;
  /** True while the terminal intro covers the page. */
  introOpen: boolean;
};

const listeners = new Set<() => void>();

let state: RoadState = {
  station: "start",
  progress: 0,
  coins: 0,
  layout: { start: 0, road: 0.15, products: 0.45, night: 0.75, faq: 1, contact: 1 },
  introOpen: true,
};

function emit() {
  listeners.forEach((l) => l());
}

export const roadStore = {
  get: () => state,
  set(patch: Partial<RoadState>) {
    // Progress changes every frame; only notify React for the rest.
    const notify = Object.keys(patch).some((k) => k !== "progress" && patch[k as keyof RoadState] !== state[k as keyof RoadState]);
    state = { ...state, ...patch };
    if (notify) emit();
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function useRoadState<T>(select: (s: RoadState) => T): T {
  return useSyncExternalStore(
    roadStore.subscribe,
    () => select(roadStore.get()),
    () => select(roadStore.get()),
  );
}

/**
 * The road runs from the top of the page to the end of the night section.
 * Scroll position → road progress, and each station's start on the road.
 */
export function measureRoad() {
  const night = document.getElementById("night");
  const vh = window.innerHeight;
  const end = night ? night.offsetTop + night.offsetHeight - vh : document.body.scrollHeight - vh;
  const total = Math.max(end, 1);

  const layout = {} as RoadLayout;
  for (const s of stations) {
    const el = document.getElementById(s.id);
    const top = el ? el.offsetTop - vh * 0.5 : total;
    layout[s.id] = Math.min(Math.max(top / total, 0), 1);
  }
  layout.start = 0;
  return { total, layout };
}
