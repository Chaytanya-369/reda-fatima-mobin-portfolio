import manifest from "@/content/media.generated.json";
import cmsManifest from "@/content/media.cms.generated.json";

export type MediaEntry = {
  src: string;
  width: number;
  height: number;
  widths: number[];
  color: string;
  source: "original" | "pdf-extract" | "cms";
  temp: boolean;
  /** CSS object-position from the focal point set in Sanity (ids ending in "@x-y"). */
  position?: string;
};

/** Built-in images (npm run media) plus images uploaded in Sanity (scripts/sync-cms.mjs). */
const m = { ...(manifest as Record<string, MediaEntry>), ...(cmsManifest as Record<string, MediaEntry>) };

export function getMedia(id: string): MediaEntry {
  // "gharq-diver@50-30" = image "gharq-diver" with its focal point at 50% / 30%.
  const [base, focus] = id.split("@");
  const e = m[base];
  if (!e) throw new Error(`Unknown media id "${base}" — add it to scripts/media-sources.mjs and run npm run media, or publish it from Sanity`);
  if (!focus) return e;
  const [x, y] = focus.split("-");
  return { ...e, position: `${x}% ${y}%` };
}

export const srcSet = (e: MediaEntry, fmt: "avif" | "webp") => e.widths.map((w) => `${e.src}-${w}.${fmt} ${w}w`).join(", ");
export const fallbackSrc = (e: MediaEntry, max = 1200) => {
  const w = [...e.widths].reverse().find((x) => x <= max) ?? e.widths[0];
  return `${e.src}-${w}.webp`;
};
export const largestSrc = (e: MediaEntry) => `${e.src}-${e.widths[e.widths.length - 1]}.webp`;
