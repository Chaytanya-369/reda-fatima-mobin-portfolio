/**
 * Turns the website's built-in content (src/content/*.ts) into Sanity documents.
 * Pure: images are referenced through `asset(mediaId)`, supplied by the caller
 * (real uploaded asset ids in import-local-content.ts, fake ones in check.ts).
 */
import { localProjects, type Block, type MediaRef } from "../../src/content/projects";
import { localArticles, authorPage } from "../../src/content/writing";
import { localPhotographs, localAbhaav } from "../../src/content/photography";
import { localLaurels } from "../../src/content/laurels";
import { localCopy } from "../../src/content/copy";
import {
  localSite, localContact, localOrganisations, localHeroReel, localDimensions,
  localJourney, localProcessStages, localSkills, localKit,
} from "../../src/content/site";

type AssetRef = (mediaId: string) => string;
let n = 0;
const key = () => `k${(n++).toString(36).padStart(6, "0")}`;
const withKeys = <T extends object>(arr: T[]) => arr.map((x) => ({ _key: key(), ...x }));

/** Every built-in media id the documents use. */
export function mediaIds(): string[] {
  const ids = new Set<string>();
  const add = (m?: MediaRef) => m && ids.add(m.id);
  for (const p of localProjects) {
    add(p.cover); add(p.backdrop); add(p.poster);
    for (const b of p.blocks) {
      if (b.type === "gallery") b.items.forEach(add);
      if (b.type === "video") add(b.poster);
    }
  }
  localHeroReel.forEach((r) => ids.add(r.id));
  localProcessStages.forEach((s) => ids.add(s.img));
  localPhotographs.forEach((p) => ids.add(p.id));
  const a = localCopy.about;
  [a.screenImage, a.portrait, a.portraitInset].forEach(add);
  return [...ids];
}

export function buildDocs(asset: AssetRef) {
  n = 0;
  const img = (id: string) => ({ _type: "image", asset: { _type: "reference", _ref: asset(id) } });
  const fig = (m: MediaRef) => ({ ...img(m.id), alt: m.alt, ...(m.caption ? { caption: m.caption } : {}) });
  const para = (body: string[]) => body.join("\n\n");

  const block = (b: Block) => {
    const k = { _key: key() };
    switch (b.type) {
      case "lead": return { ...k, _type: "lead", text: b.text };
      case "text": return { ...k, _type: "textSection", ...(b.heading ? { heading: b.heading } : {}), body: para(b.body) };
      case "gallery": return { ...k, _type: "gallery", layout: b.layout, images: b.items.map((m) => ({ _key: key(), ...fig(m) })), ...(b.caption ? { caption: b.caption } : {}) };
      case "video": return { ...k, _type: "video", youtube: `https://www.youtube.com/watch?v=${b.youtubeId}`, title: b.title, poster: fig({ ...b.poster, caption: undefined }) };
      case "voices": return { ...k, _type: "quotes", lines: b.lines, cite: b.cite };
      case "stat": return { ...k, _type: "stats", items: withKeys(b.items) };
      case "list": return { ...k, _type: "bulletList", heading: b.heading, items: b.items };
      case "headlines": return { ...k, _type: "articleList", heading: b.heading, filter: b.filter, ...(b.note ? { note: b.note } : {}) };
    }
  };

  const projects = localProjects.map((p, i) => ({
    _id: `project-${p.slug}`,
    _type: "project",
    title: p.title,
    slug: { _type: "slug", current: p.slug },
    order: i + 1,
    act: p.act,
    category: p.category,
    format: p.format,
    summary: p.summary,
    roles: p.role,
    accent: p.accent,
    cover: fig(p.cover),
    ...(p.backdrop ? { backdrop: img(p.backdrop.id) } : {}),
    ...(p.poster ? { poster: fig(p.poster) } : {}),
    blocks: p.blocks.map(block),
    ...(p.recognition ? { recognition: p.recognition } : {}),
    ...(p.credit ? { credit: p.credit } : {}),
    ...(p.links ? { links: p.links.map((l) => ({ _key: key(), ...l })) } : {}),
    ...(p.privateLinks ? { privateLinks: p.privateLinks } : {}),
  }));

  const articles = localArticles.map((a, i) => ({
    _id: `article-${String(i + 1).padStart(2, "0")}`,
    _type: "article",
    title: a.title,
    url: a.url,
    date: a.date,
    section: a.section,
    featured: !!a.featured,
    exclusive: !!a.exclusive,
  }));

  const settings = {
    _id: "settings",
    _type: "settings",
    name: localSite.name,
    tagline: localSite.tagline,
    role: localSite.role,
    organisation: localSite.organisation,
    seoTitle: localSite.title,
    seoDescription: localSite.description,
    contact: {
      email: localContact.email,
      phone: localContact.phoneDisplay,
      linkedin: localContact.linkedin,
      instagram: localContact.instagram,
      instagramHandle: localContact.instagramHandle,
    },
    organisations: localOrganisations,
    authorPage,
  };

  const c = localCopy;
  const home = {
    _id: "home",
    _type: "home",
    hero: {
      kicker: c.hero.kicker,
      title: c.hero.title,
      lead: c.hero.lead,
      reel: localHeroReel.map((r) => ({ _key: key(), image: img(r.id), project: { _type: "reference", _ref: `project-${r.slug}` }, label: r.label })),
    },
    about: {
      screenImage: fig(c.about.screenImage),
      screenLabel: c.about.screenLabel,
      screenCaption: c.about.screenCaption,
      portrait: fig(c.about.portrait),
      portraitInset: fig(c.about.portraitInset),
      portraitsCaption: c.about.portraitsCaption,
      heading: c.about.heading,
      lead: c.about.lead,
      body: para(c.about.body),
      dimensions: withKeys(localDimensions.map((d) => ({ title: d.title, body: d.body }))),
    },
    journey: { heading: c.journey.heading, note: c.journey.note, scenes: withKeys(localJourney.map((s) => ({ heading: s.slug, action: s.action }))) },
    nowShowing: { heading: c.nowShowing.heading },
    disciplines: { heading: c.disciplines.heading, intro: c.disciplines.intro },
    association: { heading: c.association.heading, statement: c.association.statement },
    index: { heading: c.index.heading },
    process: {
      heading: c.process.heading,
      intro: c.process.intro,
      stages: localProcessStages.map((s) => ({ _key: key(), title: s.title, body: s.body, projects: s.ref, image: img(s.img) })),
    },
    skills: withKeys(localSkills.map((g) => ({ group: g.group, items: g.items }))),
    kit: withKeys(localKit.map((g) => ({ group: g.group, items: g.items }))),
    recognition: { heading: c.recognition.heading, lead: c.recognition.lead, laurels: withKeys(localLaurels.map((l) => ({ ...l }))) },
    voices: { heading: c.voices.heading },
    photography: {
      heading: c.photography.heading,
      intro: c.photography.intro,
      photos: localPhotographs.map((p) => ({ _key: key(), image: fig({ id: p.id, alt: p.alt, caption: p.caption }), shape: p.span })),
      essay: { title: localAbhaav.title, url: localAbhaav.href },
    },
    writing: { heading: c.writing.heading, intro: c.writing.intro },
    contact: { heading: c.contact.heading, intro: c.contact.intro },
  };

  return [settings, home, ...projects, ...articles];
}
