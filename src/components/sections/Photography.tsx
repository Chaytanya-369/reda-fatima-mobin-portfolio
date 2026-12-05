"use client";
import { useState } from "react";
import Img from "../Img";
import Split from "../Split";
import Eyebrow from "../Eyebrow";
import Lightbox from "../Lightbox";
import { photographs, abhaav } from "@/content/photography";
import { copy } from "@/content/copy";
import Rich from "../Rich";

export default function Photography() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="photo s-black" id="photography" tabIndex={-1} aria-labelledby="photo-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow light>Photography</Eyebrow>
            <h2 id="photo-title" className="h2"><Split text={copy.photography.heading} /></h2>
          </div>
          <div className="sec-head__side" data-reveal="up">
            <p><Rich text={copy.photography.intro} /></p>
            <a href={abhaav.href} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              {abhaav.label.toLowerCase() === "photo essay" ? `View the ${abhaav.title} photo essay` : abhaav.label} <span className="btn__icon" aria-hidden="true">↗</span><span className="sr-only">(opens Google Drive in a new tab)</span>
            </a>
          </div>
        </div>

        <ul className="contact-sheet">
          {photographs.map((p, i) => (
            <li key={i} className={`sheet sheet--${p.span}`}>
              <p className="sheet__meta mono-cap" aria-hidden="true"><span>N° {String(i + 1).padStart(2, "0")}</span><span>{p.caption}</span></p>
              <button className="sheet__btn" onClick={() => setOpen(i)} data-cursor="Open" aria-label={`Open image: ${p.alt}`}>
                <span className="sheet__img" data-reveal="image">
                  <Img id={p.id} alt={p.alt} sizes="(max-width: 700px) 92vw, (max-width: 1200px) 46vw, 34vw" fill />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox items={photographs} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </section>
  );
}
