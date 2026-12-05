/**
 * CMS OVERRIDES — content edited in Sanity Studio.
 *
 * `npm run build` / `npm run dev` first run scripts/sync-cms.mjs, which downloads the
 * published content from Sanity (when SANITY_PROJECT_ID is set) and writes it to
 * cms.generated.json in exactly the shapes used by the files in this folder.
 * Each content file uses the CMS value when present and falls back to its own
 * local copy otherwise, so the site always builds — with or without Sanity.
 */
import data from "./cms.generated.json";
import type { Project } from "./projects";
import type { Article } from "./writing";
import type { Photograph } from "./photography";
import type { Copy } from "./copy";
import type { localSite, localContact, localHeroReel, localDimensions, localSkills, localKit, localProcessStages, localJourney } from "./site";
import type { Laurel } from "./laurels";

export type CmsData = Partial<{
  site: typeof localSite;
  contact: typeof localContact;
  organisations: string[];
  heroReel: typeof localHeroReel;
  dimensions: typeof localDimensions;
  skills: typeof localSkills;
  kit: typeof localKit;
  processStages: typeof localProcessStages;
  journey: typeof localJourney;
  projects: Project[];
  articles: Article[];
  authorPage: string;
  photographs: Photograph[];
  abhaav: { title: string; label: string; href: string };
  laurels: Laurel[];
  copy: Partial<Copy>;
}>;

export const cms = data as unknown as CmsData;

/** Merge CMS copy over local copy one section at a time, ignoring empty CMS fields. */
export function mergeSection<T extends object>(local: T, remote?: Partial<T>): T {
  if (!remote) return local;
  const out = { ...local };
  for (const k of Object.keys(remote) as (keyof T)[]) {
    const v = remote[k];
    if (v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0)) out[k] = v as T[keyof T];
  }
  return out;
}
