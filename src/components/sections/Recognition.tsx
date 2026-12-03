import Split from "../Split";
import Eyebrow from "../Eyebrow";
import Laurel from "../Laurel";
import Voices from "../Voices";
import { projects } from "@/content/projects";
import { articles } from "@/content/writing";

/** Only selections documented in the portfolio. */
export const laurels = [
  { festival: "Janakpur International Film Festival", role: "Official Selection", film: "Gharq" },
  { festival: "Nagpur Film Festival", role: "Official Selection", film: "Gharq" },
  { festival: "India Doc Project × NIV Art Centre", role: "Selected & Screened", film: "Gharq" },
  { festival: "14th CMS International Children’s Film Festival", role: "Indian Panorama", film: "Crossroads" },
];

export default function Recognition() {
  const stats = [
    { v: String(laurels.length).padStart(2, "0"), l: "Festival selections & screenings" },
    { v: String(projects.length).padStart(2, "0"), l: "Projects in this portfolio" },
    { v: String(articles.length).padStart(2, "0"), l: "Articles on ETBrandEquity" },
  ];
  return (
    <>
      <section className="recog s-black" aria-labelledby="recog-title">
        <div className="recog__glow" aria-hidden="true" />
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Eyebrow light>Recognition</Eyebrow>
              <h2 id="recog-title" className="h2"><Split text="Made to be seen." italic={["seen."]} /></h2>
              <p className="recog__lead" data-reveal="up">Reda’s documentaries have travelled to festivals and screenings — Gharq to three, Crossroads to the Indian Panorama of the CMS International Children’s Film Festival.</p>
            </div>
            <dl className="stats" data-reveal="stagger">
              {stats.map((s) => (
                <div key={s.l}><dt>{s.l}</dt><dd>{s.v}</dd></div>
              ))}
            </dl>
          </div>
          <ul className="laurels" data-reveal="stagger">
            {laurels.map((l) => <li key={l.festival}><Laurel {...l} /></li>)}
          </ul>
        </div>
      </section>
      <Voices />
    </>
  );
}
