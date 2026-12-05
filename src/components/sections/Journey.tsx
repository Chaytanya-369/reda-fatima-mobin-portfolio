import Split from "../Split";
import Eyebrow from "../Eyebrow";

import { journey as scenes } from "@/content/site";
import { copy } from "@/content/copy";

/**
 * Career path set as a screenplay page. Scene headings and action lines only —
 * every line restates a fact from the portfolio; there is no invented dialogue.
 */

export default function Journey() {
  return (
    <section className="journey s-sand" aria-labelledby="journey-title">
      <div className="wrap journey__grid">
        <div className="journey__head">
          <Eyebrow>Journey</Eyebrow>
          <h2 id="journey-title" className="h2"><Split text={copy.journey.heading} /></h2>
          <p className="journey__note" data-reveal="up">{copy.journey.note}</p>
        </div>

        <article className="script" data-reveal="up" aria-label="Career path, written as a screenplay page">
          <p className="script__page" aria-hidden="true">Page 01</p>
          <p className="script__trans script__trans--left">FADE IN:</p>
          {scenes.map((s, i) => (
            <div key={i} className="script__scene">
              <p className="script__slug"><span className="script__num" aria-hidden="true">{i + 1}</span>{s.slug}</p>
              <p className="script__action">{s.action}</p>
              {i < scenes.length - 1 && <p className="script__trans">CUT TO:</p>}
            </div>
          ))}
          <p className="script__trans">TO BE CONTINUED.</p>
        </article>
      </div>
    </section>
  );
}
