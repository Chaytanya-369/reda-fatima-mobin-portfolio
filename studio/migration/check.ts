/**
 * Offline round-trip test: built-in content -> Sanity documents (build-docs.ts)
 * -> site content (scripts/sync-cms.mjs mapping). The result must equal the
 * built-in content, which proves the migration and the build-time sync agree.
 * Run: npm run check-migration
 */
import { buildDocs, mediaIds } from "./build-docs";
// @ts-expect-error — plain JS module
import { mapContent } from "../../scripts/sync-cms.mjs";
import manifest from "../../src/content/media.generated.json";
import { localProjects } from "../../src/content/projects";
import { localArticles, authorPage } from "../../src/content/writing";
import { localPhotographs, localAbhaav } from "../../src/content/photography";
import { localLaurels } from "../../src/content/laurels";
import { localCopy } from "../../src/content/copy";
import * as S from "../../src/content/site";

const ids = mediaIds();
const assets = Object.fromEntries(ids.map((id) => [`image-${id}`, { _id: `image-${id}`, originalFilename: `rfm-local--${id}.webp` }]));
const docs = buildDocs((id) => `image-${id}`);
const { content: c, needed } = mapContent(docs, assets, manifest);

const norm = (x: unknown) => JSON.parse(JSON.stringify(x, (_k, v) => (v === undefined || v === false ? undefined : v)));
let failures = 0;
const eq = (name: string, a: unknown, b: unknown) => {
  const A = JSON.stringify(norm(a)), B = JSON.stringify(norm(b));
  if (A === B) return console.log(`  ok   ${name}`);
  failures++;
  console.log(`  FAIL ${name}`);
  for (let i = 0; i < Math.max(A.length, B.length); i++) if (A[i] !== B[i]) { console.log(`       built-in: …${A.slice(Math.max(0, i - 60), i + 80)}\n       via CMS : …${B.slice(Math.max(0, i - 60), i + 80)}`); break; }
};

console.log(`${docs.length} documents, ${ids.length} images (${needed.length} would be re-processed)`);
eq("projects", localProjects.map((p) => ({ ...p, accent: p.accent, backdrop: p.backdrop && { id: p.backdrop.id, alt: "" } })), c.projects);
eq("articles", localArticles, c.articles);
eq("authorPage", authorPage, c.authorPage);
eq("site", { name: S.localSite.name, title: S.localSite.title, description: S.localSite.description, tagline: S.localSite.tagline, role: S.localSite.role, organisation: S.localSite.organisation }, c.site);
eq("contact", S.localContact, c.contact);
eq("organisations", S.localOrganisations, c.organisations);
eq("heroReel", S.localHeroReel, c.heroReel);
eq("dimensions", S.localDimensions, c.dimensions);
eq("journey", S.localJourney, c.journey);
eq("processStages", S.localProcessStages, c.processStages);
eq("skills", S.localSkills, c.skills);
eq("kit", S.localKit, c.kit);
eq("laurels", localLaurels, c.laurels);
eq("photographs", localPhotographs, c.photographs);
eq("abhaav", localAbhaav, c.abhaav);
eq("copy", localCopy, c.copy);
if (needed.length) { failures++; console.log("  FAIL built-in images would be re-processed instead of reused"); }
console.log(failures ? `\n${failures} difference(s)` : "\nAll content survives the round trip.");
process.exit(failures ? 1 : 0);
