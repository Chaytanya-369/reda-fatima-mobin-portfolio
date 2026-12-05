/**
 * Photography gallery on the home page. Fitoor was made from Reda's own still
 * photographs (scripting, photography and direction are hers), so its frames
 * are included here alongside her portrait, architecture and product work.
 */
import { cms } from "./cms";

export type Photograph = { id: string; alt: string; caption: string; span: "tall" | "square" | "wide" | "portrait" };

export const localPhotographs: Photograph[] = [
  { id: "photo-hands", alt: "A woman with eyes closed as red-painted hands cradle her face", caption: "Portrait study", span: "tall" },
  { id: "photo-tomb", alt: "Humayun’s Tomb in warm evening light, framed by tall palms", caption: "Humayun’s Tomb, Delhi", span: "square" },
  { id: "fitoor-forest", alt: "A couple walks through a sunlit grove", caption: "From Fitoor", span: "wide" },
  { id: "photo-couple", alt: "Studio portrait: a young woman in a cream sweater, a man close behind her in shadow", caption: "Studio portrait", span: "portrait" },
  { id: "photo-jewellery", alt: "A diamond pendant and chain catching a streak of light", caption: "Product study", span: "wide" },
  { id: "fitoor-red", alt: "A woman laughs, hands at her face, wrapped in red light", caption: "From Fitoor", span: "wide" },
  { id: "fitoor-cave", alt: "A woman sits beside a wounded man, arrows resting against the rock", caption: "From Fitoor", span: "wide" },
];
export const photographs = cms.photographs?.length ? cms.photographs : localPhotographs;

export const localAbhaav = {
  title: "Abhaav",
  label: "Photo essay",
  href: "https://drive.google.com/file/d/1IbTLr8oI87yr1EvvOUh3RaDXpjQFfLip/view?usp=sharing",
};
export const abhaav = cms.abhaav?.href ? cms.abhaav : localAbhaav;
