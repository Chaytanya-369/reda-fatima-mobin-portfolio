/**
 * SYNC CMS — runs automatically before `npm run dev` and `npm run build`.
 *
 * With SANITY_PROJECT_ID set (environment, or .env.local / .env), downloads the
 * PUBLISHED content from Sanity and writes:
 *   src/content/cms.generated.json        content, in the shapes used by src/content/*.ts
 *   src/content/media.cms.generated.json  image manifest for images uploaded in Sanity
 *   public/media/cms/*                     AVIF + WebP versions of those images (self-hosted)
 *
 * Without SANITY_PROJECT_ID it writes empty files and the site uses its built-in content.
 * If Sanity is configured but cannot be reached, the build FAILS on purpose, so an
 * outage never publishes the old built-in content over the client's edits.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_OUT = path.join(root, "src/content/cms.generated.json");
const MEDIA_OUT = path.join(root, "src/content/media.cms.generated.json");
const LOCAL_MANIFEST = path.join(root, "src/content/media.generated.json");
const MEDIA_DIR = path.join(root, "public/media/cms");
const CACHE_DIR = path.join(root, ".cms-cache");
const WIDTHS = [480, 800, 1200, 1600, 2000, 2600];
const API_VERSION = "v2025-02-19";

// ---------------------------------------------------------------------------
// Mapping: Sanity documents -> site content (pure; also used by the migration test)
// ---------------------------------------------------------------------------

const pad = (n) => String(n).padStart(2, "0");
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0)));
const paragraphs = (t) => (t || "").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
const youtubeId = (v = "") => (v.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || [])[1] || v.trim();

/**
 * @param {any[]} docs     published documents (settings, home, project, article)
 * @param {Record<string, any>} assets  sanity.imageAsset documents by _id
 * @param {Record<string, unknown>} localManifest  built-in media manifest (ids)
 */
export function mapContent(docs, assets, localManifest) {
  const byId = Object.fromEntries(docs.map((d) => [d._id, d]));
  const needed = new Map(); // assetId -> asset (images that must be processed)

  /** Sanity image (with alt/caption fields) -> { id, alt, caption } used by <Img>. */
  const media = (img, fallbackAlt = "") => {
    const ref = img?.asset?._ref;
    if (!ref) return undefined;
    const a = assets[ref];
    if (!a) throw new Error(`Image asset ${ref} not found`);
    const local = /^rfm-local--(.+)\.[a-z0-9]+$/i.exec(a.originalFilename || "");
    let id;
    if (local && localManifest[local[1]]) id = local[1]; // image that shipped with the site: reuse its files
    else { id = cmsId(ref); needed.set(ref, a); }
    const h = img.hotspot;
    if (h && (Math.abs(h.x - 0.5) > 0.01 || Math.abs(h.y - 0.5) > 0.01)) id += `@${Math.round(h.x * 100)}-${Math.round(h.y * 100)}`;
    return { id, alt: img.alt ?? fallbackAlt, ...(img.caption ? { caption: img.caption } : {}) };
  };
  const deref = (r) => (r?._ref ? byId[r._ref] : undefined);

  const settings = byId["settings"];
  const home = byId["home"];
  const out = {};

  if (settings) {
    out.site = clean({ name: settings.name, title: settings.seoTitle, description: settings.seoDescription, tagline: settings.tagline, role: settings.role, organisation: settings.organisation });
    const c = settings.contact || {};
    out.contact = clean({
      email: c.email,
      phoneDisplay: c.phone,
      phoneHref: c.phone ? `tel:${c.phone.replace(/[^\d+]/g, "")}` : undefined,
      linkedin: c.linkedin,
      instagram: c.instagram,
      instagramHandle: c.instagramHandle,
    });
    out.organisations = settings.organisations || [];
    if (settings.authorPage) out.authorPage = settings.authorPage;
  }

  if (home) {
    const h = home;
    out.heroReel = (h.hero?.reel || []).filter((r) => r.image?.asset).map((r) => ({ id: media(r.image).id, slug: deref(r.project)?.slug?.current || "", label: r.label || "" }));
    out.dimensions = (h.about?.dimensions || []).map((d) => ({ title: d.title || "", body: d.body || "" }));
    out.journey = (h.journey?.scenes || []).map((s) => ({ slug: s.heading || "", action: s.action || "" }));
    out.processStages = (h.process?.stages || []).filter((s) => s.image?.asset).map((s, i) => ({ n: pad(i + 1), title: s.title || "", body: s.body || "", ref: s.projects || "", img: media(s.image).id }));
    out.skills = (h.skills || []).map((g) => ({ group: g.group || "", items: g.items || [] }));
    out.kit = (h.kit || []).map((g) => ({ group: g.group || "", items: g.items || [] }));
    out.laurels = (h.recognition?.laurels || []).map((l) => ({ festival: l.festival || "", role: l.role || "", film: l.film || "" }));
    out.photographs = (h.photography?.photos || []).filter((p) => p.image?.asset).map((p) => ({ ...media(p.image), caption: p.image.caption || "", span: p.shape || "square" }));
    const e = h.photography?.essay;
    if (e?.url) out.abhaav = { title: e.title || "", label: "Photo essay", href: e.url };
    const a = h.about || {};
    out.copy = {
      hero: clean({ kicker: h.hero?.kicker, title: h.hero?.title, lead: h.hero?.lead }),
      about: clean({
        screenLabel: a.screenLabel, screenCaption: a.screenCaption, screenImage: media(a.screenImage),
        portrait: media(a.portrait), portraitInset: media(a.portraitInset), portraitsCaption: a.portraitsCaption,
        heading: a.heading, lead: a.lead, body: paragraphs(a.body),
      }),
      journey: clean({ heading: h.journey?.heading, note: h.journey?.note }),
      nowShowing: clean({ heading: h.nowShowing?.heading }),
      disciplines: clean({ heading: h.disciplines?.heading, intro: h.disciplines?.intro }),
      association: clean({ heading: h.association?.heading, statement: h.association?.statement }),
      index: clean({ heading: h.index?.heading }),
      process: clean({ heading: h.process?.heading, intro: h.process?.intro }),
      recognition: clean({ heading: h.recognition?.heading, lead: h.recognition?.lead }),
      voices: clean({ heading: h.voices?.heading }),
      photography: clean({ heading: h.photography?.heading, intro: h.photography?.intro }),
      writing: clean({ heading: h.writing?.heading, intro: h.writing?.intro }),
      contact: clean({ heading: h.contact?.heading, intro: h.contact?.intro }),
    };
  }

  const articles = docs.filter((d) => d._type === "article" && d.url && d.title)
    .sort((x, y) => (y.date || "").localeCompare(x.date || ""))
    .map((d) => clean({ title: d.title, url: d.url, date: d.date || "", section: d.section || "", featured: d.featured || undefined, exclusive: d.exclusive || undefined }));
  if (articles.length) out.articles = articles;

  const projects = docs.filter((d) => d._type === "project" && d.slug?.current && d.cover?.asset)
    .sort((x, y) => (x.order ?? 999) - (y.order ?? 999) || (x.title || "").localeCompare(y.title || ""))
    .map((d, i) => clean({
      slug: d.slug.current,
      n: pad(i + 1),
      title: d.title || "",
      category: d.category || "documentary",
      format: d.format || "",
      act: d.act || "storyteller",
      summary: d.summary || "",
      role: d.roles || [],
      cover: media(d.cover),
      backdrop: media(d.backdrop),
      poster: media(d.poster),
      accent: d.accent || "#e03c31",
      recognition: d.recognition,
      credit: d.credit,
      links: (d.links || []).filter((l) => l.href).map((l) => clean({ label: l.label || l.href, href: l.href, note: l.note })),
      privateLinks: d.privateLinks,
      blocks: (d.blocks || []).map((b) => mapBlock(b, media)).filter(Boolean),
    }));
  if (projects.length) out.projects = projects;

  return { content: out, needed: [...needed.values()] };
}

function mapBlock(b, media) {
  switch (b._type) {
    case "lead": return b.text ? { type: "lead", text: b.text } : null;
    case "textSection": return { type: "text", ...clean({ heading: b.heading }), body: paragraphs(b.body) };
    case "gallery": {
      const items = (b.images || []).filter((i) => i.asset).map((i) => media(i));
      return items.length ? clean({ type: "gallery", layout: b.layout || "mosaic", items, caption: b.caption }) : null;
    }
    case "video": return b.youtube && b.poster?.asset ? { type: "video", youtubeId: youtubeId(b.youtube), title: b.title || "", poster: media(b.poster) } : null;
    case "quotes": return b.lines?.length ? { type: "voices", lines: b.lines, cite: b.cite || "" } : null;
    case "stats": return b.items?.length ? { type: "stat", items: b.items.map((s) => ({ value: s.value || "", label: s.label || "" })) } : null;
    case "bulletList": return b.items?.length ? { type: "list", heading: b.heading || "", items: b.items } : null;
    case "articleList": return clean({ type: "headlines", heading: b.heading || "", filter: b.filter || "featured", note: b.note });
    default: return null;
  }
}

/** Short, stable id for an uploaded image: "image-<sha1>-WxH-ext" -> "cms-<first 12 of sha1>". */
export const cmsId = (ref) => `cms-${ref.replace(/^image-/, "").split("-")[0].slice(0, 12)}`;

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------

function loadEnv() {
  for (const f of [".env.local", ".env"]) {
    const p = path.join(root, f);
    if (!fs.existsSync(p)) continue;
    for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
      const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/.exec(line);
      if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
}

const write = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");

async function query(projectId, dataset, groq) {
  const url = `https://${projectId}.api.sanity.io/${API_VERSION}/data/query/${dataset}?query=${encodeURIComponent(groq)}&perspective=published`;
  const headers = process.env.SANITY_READ_TOKEN ? { Authorization: `Bearer ${process.env.SANITY_READ_TOKEN}` } : {};
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Sanity query failed (${res.status}): ${(await res.text()).slice(0, 300)}`);
  return (await res.json()).result;
}

async function processImage(asset, sharp) {
  const id = cmsId(asset._id);
  const { width: W, height: H } = asset.metadata?.dimensions || {};
  const widths = [...new Set([...WIDTHS.filter((w) => w < Math.min(W, 2600)), Math.min(W, 2600)])];
  const last = path.join(MEDIA_DIR, `${id}-${widths[widths.length - 1]}.webp`);
  if (!fs.existsSync(last)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    const cached = path.join(CACHE_DIR, `${id}.${asset.extension || "img"}`);
    if (!fs.existsSync(cached)) {
      const res = await fetch(asset.url);
      if (!res.ok) throw new Error(`Could not download ${asset.url} (${res.status})`);
      fs.writeFileSync(cached, Buffer.from(await res.arrayBuffer()));
    }
    fs.mkdirSync(MEDIA_DIR, { recursive: true });
    for (const w of widths) {
      const base = sharp(cached).rotate().resize({ width: w, withoutEnlargement: true });
      await base.clone().avif({ quality: 55, effort: 4 }).toFile(path.join(MEDIA_DIR, `${id}-${w}.avif`));
      await base.clone().webp({ quality: 80 }).toFile(path.join(MEDIA_DIR, `${id}-${w}.webp`));
    }
    console.log(`  processed ${asset.originalFilename || id} -> ${widths.join(", ")}`);
  }
  const top = Math.min(W, 2600);
  const bg = asset.metadata?.palette?.dominant?.background || "#1a1716";
  return [id, { src: `/media/cms/${id}`, width: top, height: Math.round((H * top) / W), widths, color: bg, source: "cms", temp: false }];
}

async function main() {
  loadEnv();
  const projectId = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET || "production";
  if (!projectId) {
    write(CONTENT_OUT, {});
    write(MEDIA_OUT, {});
    console.log("sync-cms: SANITY_PROJECT_ID not set — using the built-in content.");
    return;
  }
  console.log(`sync-cms: fetching published content from Sanity (${projectId}/${dataset})…`);
  const docs = await query(projectId, dataset, `*[_type in ["settings", "home", "project", "article"] && !(_id in path("drafts.**"))]`);
  const assetList = await query(projectId, dataset, `*[_type == "sanity.imageAsset"]{_id, originalFilename, url, extension, metadata{dimensions, palette{dominant{background}}}}`);
  await writeOutputs(docs, Object.fromEntries(assetList.map((a) => [a._id, a])));
}

/** Map documents, process newly uploaded images and write the generated files. */
export async function writeOutputs(docs, assets) {
  const localManifest = JSON.parse(fs.readFileSync(LOCAL_MANIFEST, "utf8"));
  const { content, needed } = mapContent(docs, assets, localManifest);

  const manifest = {};
  if (needed.length) {
    const sharp = (await import("sharp")).default;
    for (const a of needed) {
      const [id, entry] = await processImage(a, sharp);
      manifest[id] = entry;
    }
  }
  write(CONTENT_OUT, content);
  write(MEDIA_OUT, manifest);
  console.log(`sync-cms: ${content.projects?.length ?? 0} projects, ${content.articles?.length ?? 0} articles, ${needed.length} uploaded image(s).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error("sync-cms failed:", e.message); process.exit(1); });
}
