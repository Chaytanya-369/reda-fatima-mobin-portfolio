/**
 * SITE CONTENT — profile, contact and home-page lists.
 * Facts here are taken from "Reda Fatma Mobin Portfolio.pdf". Do not add
 * claims that are not documented there.
 * `local*` values are the built-in copy; content published in Sanity overrides them (see ./cms.ts).
 */
import { cms, mergeSection } from "./cms";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

const pick = <T,>(remote: T[] | undefined, local: T[]) => (remote?.length ? remote : local);

export const localSite = {
  name: "Reda Fatma Mobin",
  shortName: "Reda",
  title: "Reda Fatma Mobin | Filmmaker, Screenwriter & Creative Strategist",
  description:
    "Explore the creative portfolio of Reda Fatma Mobin, showcasing documentary filmmaking, screenwriting, direction, photography, journalism, and digital media strategy.",
  concept: "Stories that stay.",
  headline: "Making sense of the world, one frame at a time.",
  positioning: ["A filmmaker’s eye.", "A storyteller’s mind.", "A strategist’s perspective."],
  disciplines: ["Documentary", "Screenwriting", "Direction", "Photography", "Journalism", "Social Strategy"],
  role: "Assistant Manager, Marketing & Communications",
  organisation: "Indian School of Business",
  tagline: "Filmmaker · Screenwriter · Creative Strategist",
};
export const site = mergeSection(localSite, cms.site);

export const localContact = {
  email: "redafatmamobin@gmail.com",
  phoneDisplay: "+91 91169 64079",
  phoneHref: "tel:+919116964079",
  linkedin: "https://www.linkedin.com/in/reda-fatma-mobin-9019a31a9/",
  instagram: "https://www.instagram.com/redabtwthelines/",
  instagramHandle: "@redabtwthelines",
};
export const contact = mergeSection(localContact, cms.contact);

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Index", href: "/#index" },
  { label: "Photography", href: "/#photography" },
  { label: "Writing", href: "/#writing" },
  { label: "Contact", href: "/#contact" },
];

/** Career path, set as a screenplay page: scene heading + action line. Every line restates a fact from the portfolio. */
export const localJourney = [
  { slug: "INT. ELECTRONICS & COMMUNICATION ENGINEERING — DAY", action: "Reda studies Electronics and Communication Engineering. A passion for both the arts and STEM keeps pulling her towards stories." },
  { slug: "INT. AJK MCRC, JAMIA MILLIA ISLAMIA — DAY", action: "She changes course and studies Mass Communication." },
  { slug: "INT. ETBRANDEQUITY, THE ECONOMIC TIMES — JAN 2022", action: "Her media journey begins. For a year she reports on marketing, advertising and the business of brands." },
  { slug: "INT. NERDNERDY EDUCATION · MEDIZYN CARE — CONTINUOUS", action: "Two years in social media marketing. At NerdNerdy Education: short-form content for engagement and reach, and research-led posts." },
  { slug: "INT. INDIAN SCHOOL OF BUSINESS — PRESENT DAY", action: "Assistant Manager, Marketing & Communications. She leads organic content for the Admissions channels — ideating, scripting, shooting, editing and publishing." },
];
export const journey = pick(cms.journey, localJourney);

export const localDimensions = [
  {
    title: "The Storyteller",
    body: "Documentaries about people at the edges of society, a screenplay set in a time-travelling café, a centuries-old love story retold in still photographs.",
  },
  {
    title: "The Strategist",
    body: "Organic content strategy for ISB Admissions, short-form content for education and sports brands, and a year reporting on the business of brands.",
  },
  {
    title: "The Creative Thinker",
    body: "An engineer turned filmmaker, drawn to documentary as much as thriller and suspense — and, away from work, to art and painting.",
  },
];
export const dimensions = pick(cms.dimensions, localDimensions);

export const localSkills = [
  { group: "Marketing", items: ["Organic Social Media", "Copywriting", "Content Strategy", "Branded Content Creation", "Short-form Videos"] },
  { group: "Writing", items: ["Content Writing", "Screenwriting", "Research"] },
  { group: "Film & TV Production", items: ["Direction", "Camera Work", "Live Sports & Music Productions", "Storyboarding", "Video Production"] },
  { group: "Soft Skills", items: ["Negotiation", "Adaptive Leadership", "Design Thinking"] },
];
export const skills = pick(cms.skills, localSkills);

export const localKit = [
  { group: "Camera", items: ["Canon 5D Mark IV", "Nikon D7200", "Panasonic P2HD", "Sony HXC 100", "Nikon 750D"] },
  { group: "Edit & Post", items: ["Final Cut Pro", "VN", "Filmic Pro", "Snapseed", "Canva"] },
];
export const kit = pick(cms.kit, localKit);

/** The creative process, each stage grounded in documented work. `img` is the still shown on the edit-timeline monitor. */
export const localProcessStages = [
  { n: "01", title: "Observe", body: "Noticing the people most of us look past — the divers of the Yamuna, a basketball player pushing against bias.", ref: "Gharq · Crossroads", img: "crossroads-field" },
  { n: "02", title: "Research", body: "Research and transcription for documentary; in-depth analysis of the sports India competes in, turned into social content.", ref: "Gharq · Xtreme Vision", img: "gharq-shelter" },
  { n: "03", title: "Write", body: "Screenplays, scripts and dialogues — from an anthology episode to a folk tale retold frame by frame.", ref: "Saayah · Fitoor", img: "saayah-still" },
  { n: "04", title: "Direct", body: "Directing on set and behind the camera, from fiction and music video to testimonials and vox pops.", ref: "On The Loose · ISB", img: "otl-highfive" },
  { n: "05", title: "Compose", body: "Photographing people, architecture and products, indoors and out, with a deliberate eye for light.", ref: "Photography · Abhaav", img: "photo-jewellery" },
  { n: "06", title: "Communicate", body: "Shaping stories for audiences — content strategy, publishing, and reporting on the business of brands.", ref: "ISB · ETBrandEquity", img: "fitoor-forest" },
];
export const processStages = pick(cms.processStages, localProcessStages);

/** Organisations named in the portfolio (employers, clients and study). Used for the credits roll. */
export const localOrganisations = [
  "Indian School of Business",
  "ETBrandEquity · The Economic Times",
  "NerdNerdy Education",
  "Medizyn Care",
  "Xtreme Vision Sports Management",
  "AJK MCRC · Jamia Millia Islamia",
];
export const organisations = pick(cms.organisations, localOrganisations);

/** Hero background reel (wide, high-resolution stills only). `slug` links a still to a project in the hero list. */
export const localHeroReel = [
  { id: "fitoor-turban", slug: "fitoor", label: "Fitoor — Audio-Visual" },
  { id: "crossroads-stretch", slug: "crossroads", label: "Crossroads — Documentary" },
  { id: "otl-highfive", slug: "on-the-loose", label: "On The Loose — Music Video" },
  { id: "saayah-still", slug: "saayah", label: "Saayah — Anthology Episode" },
  { id: "photo-hands", slug: "abhaav", label: "Abhaav — Photography" },
  { id: "gharq-diver", slug: "gharq", label: "Gharq — Documentary" },
];
export const heroReel = pick(cms.heroReel, localHeroReel);
