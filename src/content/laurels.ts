import { cms } from "./cms";

export type Laurel = { festival: string; role: string; film: string };

/** Festival selections and screenings — only those documented in the portfolio. */
export const localLaurels: Laurel[] = [
  { festival: "Janakpur International Film Festival", role: "Official Selection", film: "Gharq" },
  { festival: "Nagpur Film Festival", role: "Official Selection", film: "Gharq" },
  { festival: "India Doc Project × NIV Art Centre", role: "Selected & Screened", film: "Gharq" },
  { festival: "14th CMS International Children’s Film Festival", role: "Indian Panorama", film: "Crossroads" },
];

export const laurels = cms.laurels?.length ? cms.laurels : localLaurels;
