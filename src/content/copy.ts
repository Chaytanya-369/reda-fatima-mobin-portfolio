/**
 * HOME-PAGE COPY — headings, intros and the About section, editable in Sanity
 * ("Home page" document). In intros, **double asterisks** make text bold and
 * *single asterisks* make it italic.
 */
import { cms, mergeSection } from "./cms";
import type { MediaRef } from "./projects";

const localCopy = {
  hero: {
    kicker: "Reda Fatma Mobin — Filmmaker · Screenwriter · Creative Strategist",
    title: "Stories that stay.",
    lead: "Reda Fatma Mobin researches, writes, directs and shoots — documentaries, fiction and photo stories — and leads organic content for ISB Admissions.",
  },
  about: {
    screenLabel: "Reda Fatma Mobin — Showreel",
    screenCaption: "Documentaries, screenplays, photographs.",
    screenImage: { id: "fitoor-forest", alt: "Still from Fitoor: a couple walks through a sunlit grove" } as MediaRef,
    portrait: { id: "portrait-gallery", alt: "Reda Fatma Mobin standing in a gallery beside an abstract painting, wearing a long dark coat" } as MediaRef,
    portraitInset: { id: "portrait-camera", alt: "Reda behind a Panasonic broadcast camera on a tripod, framing a shot outdoors" } as MediaRef,
    portraitsCaption: "On and off set",
    heading: "Trained as an engineer. Drawn to stories.",
    lead: "Reda Fatma Mobin is a filmmaker, screenwriter and content strategist — currently an Assistant Manager in Marketing & Communications at the Indian School of Business.",
    body: [
      "Driven by a passion for both the arts and STEM, she moved from Electronics and Communication Engineering to study Mass Communication at AJK MCRC, Jamia Millia Islamia.",
      "Her media journey began at ETBrandEquity by The Economic Times, followed by two years in social media marketing with brands such as NerdNerdy Education and Medizyn Care.",
      "She is drawn to documentary filmmaking — her short films have been making festival rounds — and is equally interested in fiction, especially thriller and suspense-driven stories. Outside of work, she turns to art, painting and anything that sparks creativity.",
    ],
  },
  journey: { heading: "The story so far.", note: "Told in screenplay format. Every scene is from her portfolio." },
  nowShowing: { heading: "Now showing" },
  disciplines: {
    heading: "Seven ways to tell a story.",
    intro: "From documentary to the newsroom — every project sits in one of seven categories. Pick a slate to open the index.",
  },
  association: {
    heading: "Where the work gets made.",
    statement: "Content, told on a deadline. Reda leads organic content strategy for ISB Admissions — and shoots and edits **around 70%** of what goes live herself.",
  },
  index: { heading: "The index" },
  process: {
    heading: "From first look to final cut.",
    intro: "Six movements that run through Reda’s work — each one traced to a real project. Scroll the timeline, or pick a clip.",
  },
  recognition: {
    heading: "Made to be seen.",
    lead: "Reda’s documentaries have travelled to festivals and screenings — Gharq to three, Crossroads to the Indian Panorama of the CMS International Children’s Film Festival.",
  },
  voices: { heading: "In their own words." },
  photography: {
    heading: "Frames, held still.",
    intro: "People, architecture and products — indoors and out. Frames from *Fitoor*, a story told entirely in still photographs, sit alongside portrait and product work.",
  },
  writing: {
    heading: "Notes from the newsroom.",
    intro: "For a year at Brand Equity by The Economic Times (Times Internet), Reda reported on marketing, advertising and the business landscape of brands — from royal-themed campaigns to the economics of a blue tick.",
  },
  contact: {
    heading: "Have a story to tell?",
    intro: "For films, documentaries, writing, photography or content strategy — Reda would love to hear from you.",
  },
};

export type Copy = typeof localCopy;
export { localCopy };

const remote = cms.copy ?? {};
export const copy: Copy = Object.fromEntries(
  (Object.keys(localCopy) as (keyof Copy)[]).map((k) => [k, mergeSection(localCopy[k] as object, remote[k] as object)]),
) as Copy;
