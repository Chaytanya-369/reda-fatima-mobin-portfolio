"use client";
import Link from "next/link";
import { useState } from "react";
import Img from "./Img";
import Split from "./Split";
import Eyebrow from "./Eyebrow";
import { projects } from "@/content/projects";
import { copy } from "@/content/copy";

/** Subtitled lines taken from the films' own stills — the only quotations on the site. */
const voices = projects.flatMap((p) =>
  p.blocks.flatMap((b) => (b.type === "voices" ? b.lines.map((line) => ({ line, film: p.title, slug: p.slug, img: p.cover.id })) : [])),
);

export default function Voices() {
  const [i, setI] = useState(0);
  const v = voices[i];
  const go = (d: number) => setI((x) => (x + d + voices.length) % voices.length);

  return (
    <section className="voices s-sand" aria-labelledby="voices-title" aria-roledescription="carousel">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow>Voices from the films</Eyebrow>
            <h2 id="voices-title" className="h2"><Split text={copy.voices.heading} /></h2>
          </div>
          <div className="voices__nav">
            <span className="mono-cap" aria-hidden="true">{String(i + 1).padStart(2, "0")} / {String(voices.length).padStart(2, "0")}</span>
            <button className="sq-btn" onClick={() => go(-1)} aria-label="Previous line">←</button>
            <button className="sq-btn" onClick={() => go(1)} aria-label="Next line">→</button>
          </div>
        </div>

        <figure className="quote-card" aria-live="polite" key={i}>
          <span className="quote-card__mark" aria-hidden="true">“</span>
          <blockquote className="quote-card__text"><p>{v.line}</p></blockquote>
          <figcaption className="quote-card__cite">
            <span className="quote-card__thumb"><Img id={v.img} alt="" sizes="48px" fill /></span>
            <span className="mono-cap">Subtitle · <Link href={`/work/${v.slug}/`}>{v.film}</Link></span>
          </figcaption>
        </figure>

        <div className="voices__bars" aria-hidden="true">
          {voices.map((_, k) => <i key={k} className={k === i ? "is-on" : ""} />)}
        </div>
      </div>
    </section>
  );
}
