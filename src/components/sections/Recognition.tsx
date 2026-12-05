import Split from "../Split";
import Eyebrow from "../Eyebrow";
import Laurel from "../Laurel";
import Voices from "../Voices";
import { projects } from "@/content/projects";
import { articles } from "@/content/writing";
import { laurels } from "@/content/laurels";
import { copy } from "@/content/copy";
import Rich from "../Rich";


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
              <h2 id="recog-title" className="h2"><Split text={copy.recognition.heading} /></h2>
              <p className="recog__lead" data-reveal="up"><Rich text={copy.recognition.lead} /></p>
            </div>
            <dl className="stats" data-reveal="stagger">
              {stats.map((s) => (
                <div key={s.l}><dt>{s.l}</dt><dd>{s.v}</dd></div>
              ))}
            </dl>
          </div>
          <ul className="laurels" data-reveal="stagger">
            {laurels.map((l, i) => <li key={i}><Laurel {...l} /></li>)}
          </ul>
        </div>
      </section>
      <Voices />
    </>
  );
}
