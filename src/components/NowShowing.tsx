"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Img from "./Img";
import Split from "./Split";
import Eyebrow from "./Eyebrow";
import { projects } from "@/content/projects";

/** Frame image per film (wide, high-resolution where available). */
const frameImg: Record<string, string> = {
  gharq: "gharq-boat",
  crossroads: "crossroads-stretch",
  fitoor: "fitoor-turban",
  "on-the-loose": "otl-park",
  saayah: "saayah-still",
  abhaav: "photo-hands",
};

const films = projects.filter((p) => p.act === "storyteller");

/**
 * "Now showing": a 35mm filmstrip of the six storytelling projects. On desktop
 * (motion allowed) the section pins and the strip travels sideways while the
 * title card follows the frame in the gate. Elsewhere it is a swipeable strip.
 */
export default function NowShowing() {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      setPinned(true);
      const t = track.current!;
      const dist = () => Math.max(0, t.scrollWidth - window.innerWidth);
      const tween = gsap.to(t, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => `+=${dist() + window.innerHeight * 0.3}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.min(films.length - 1, Math.round(self.progress * (films.length - 1)))),
        },
      });
      return () => { tween.kill(); setPinned(false); setActive(0); };
    });
    return () => mm.revert();
  }, []);

  const f = films[active];

  return (
    <div className={`showing ${pinned ? "is-pinned" : ""}`} ref={pin}>
      <div className="wrap showing__head">
        <div>
          <Eyebrow light>Selected work</Eyebrow>
          <h2 id="work-title" className="h2"><Split text="Now showing" italic={["showing"]} /></h2>
        </div>
        <Link href="/#index" className="textlink-mono">All projects ({projects.length}) <span aria-hidden="true">▸</span></Link>
      </div>

      <ol className="strip" ref={track} aria-label="Films and photo stories">
        {films.map((p, k) => (
          <li key={p.slug} className={`frame ${k === active ? "is-active" : ""}`} style={{ ["--accent" as string]: p.accent }}>
            <Link href={`/work/${p.slug}/`} className="frame__link" data-cursor="View">
              <span className="frame__gate">
                <Img id={frameImg[p.slug]} alt={p.cover.alt} sizes="(max-width: 1023px) 80vw, 40vw" fill />
                <span className="frame__edge" aria-hidden="true">{p.n} · {p.title.toUpperCase()} · RFM</span>
              </span>
              {/* Shown when the strip is not pinned (mobile, reduced motion). */}
              <span className="frame__cap">
                <span className="mono-cap">{p.n} / {p.format}</span>
                <span className="frame__title">{p.title}</span>
                <span className="frame__sum">{p.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {/* Title card for the frame in the gate (pinned desktop only). */}
      <div className="wrap showing__card" aria-hidden={!pinned}>
        <p className="showing__count">{f.n} / {String(films.length).padStart(2, "0")}</p>
        <p className="showing__title" key={f.slug}>{f.title}</p>
        <p className="showing__meta">{f.format} · {f.role.slice(0, 4).join(", ")}</p>
        <p className="showing__sum">{f.summary}</p>
        <Link href={`/work/${f.slug}/`} className="btn btn--red" tabIndex={pinned ? 0 : -1}>
          {f.act === "storyteller" && f.category !== "photography" ? "View the film" : "View the project"} <span className="btn__icon" aria-hidden="true">▸</span>
        </Link>
      </div>
    </div>
  );
}
