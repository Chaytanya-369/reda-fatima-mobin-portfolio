"use client";
import { useState } from "react";
import Img from "../Img";
import Split from "../Split";
import Eyebrow from "../Eyebrow";
import Lightbox from "../Lightbox";
import { photographs, abhaav } from "@/content/photography";

export default function Photography() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="photo s-black" id="photography" tabIndex={-1} aria-labelledby="photo-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow light>Photography</Eyebrow>
            <h2 id="photo-title" className="h2"><Split text="Frames, held still." italic={["still."]} /></h2>
          </div>
          <div className="sec-head__side" data-reveal="up">
            <p>People, architecture and products — indoors and out. Frames from <em>Fitoor</em>, a story told entirely in still photographs, sit alongside portrait and product work.</p>
            <a href={abhaav.href} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              View the Abhaav photo essay <span className="btn__icon" aria-hidden="true">↗</span><span className="sr-only">(opens Google Drive in a new tab)</span>
            </a>
          </div>
        </div>

        <ul className="contact-sheet">
          {photographs.map((p, i) => (
            <li key={p.id} className={`sheet sheet--${p.span}`}>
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
