/** Shared bits for the CD shelf, used by both the CSS and the 3D versions. */

/** Where to crop each 16:9 screenshot into a square cover (CSS object-position). */
export const coverFocus: Record<string, string> = {
  vibesbnb: "0% 50%",
  thru: "0% 40%",
};

/** Horizontal crop as a 0–1 fraction, for drawing covers on a canvas. */
export const coverFocusX = (slug: string) => {
  const x = coverFocus[slug]?.split(" ")[0];
  return x ? parseFloat(x) / 100 : 0.5;
};

export const catalog = (i: number) => `KIP-${String(i + 1).padStart(3, "0")}`;

/** A 3D shelf is worth it only when WebGL works and the device isn't very low on memory. */
export function canUse3D() {
  try {
    const c = document.createElement("canvas");
    const ok = !!(c.getContext("webgl2") || c.getContext("webgl"));
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    return ok && !(mem !== undefined && mem < 4);
  } catch {
    return false;
  }
}
