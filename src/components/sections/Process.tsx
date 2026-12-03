"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Img from "../Img";
import Split from "../Split";
import Eyebrow from "../Eyebrow";
import { processStages, skills, kit } from "@/content/site";

const pad = (n: number) => String(n).padStart(2, "0");
const N = processStages.length;
const clipTones = ["#6f5a8c", "#4f7a64", "#8a6a43", "#b93329", "#5b6f8f", "#7a5b4a"];

/** Deterministic pseudo-waveform for the audio tracks. */
const wave = (seed: number, n = 120) =>
  Array.from({ length: n }, (_, i) => Math.round((0.25 + 0.75 * Math.abs(Math.sin(i * 0.37 + seed) * Math.cos(i * 0.11 + seed * 2))) * 100) / 100);

/**
 * The creative process as an edit timeline. Desktop: the section pins and the
 * playhead travels with scroll. Everywhere: each clip is a button that cues its stage.
 */
export default function Process() {
  const pin = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0.02); // playhead position 0–1
  const [manual, setManual] = useState<number | null>(null);
  const stage = manual ?? Math.min(N - 1, Math.floor(p * N));
  const s = processStages[stage];

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: pin.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 2.2}`,
        pin: true,
        scrub: true,
        onUpdate: (self) => { setManual(null); setP(Math.min(0.995, Math.max(0.005, self.progress))); },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);

  const cue = (i: number) => { setManual(i); setP((i + 0.5) / N); };
  const head = manual !== null ? (manual + 0.5) / N : p;
  const tcAt = (x: number) => `00:${pad(Math.floor(x * 12))}:${pad(Math.floor((x * 720) % 60))}`;

  return (
    <section className="process s-sand" id="process" aria-labelledby="process-title">
      <div className="process__pin" ref={pin}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Eyebrow>Process</Eyebrow>
              <h2 id="process-title" className="h2"><Split text="From first look to final cut." italic={["final", "cut."]} /></h2>
            </div>
            <p className="sec-head__side" data-reveal="up">Six movements that run through Reda’s work — each one traced to a real project. Scroll the timeline, or pick a clip.</p>
          </div>

          <div className="monitor" aria-live="polite">
            <div className="monitor__picture">
              {processStages.map((x, i) => (
                <div key={x.n} className={`monitor__slide ${i === stage ? "is-active" : ""}`} aria-hidden={i !== stage}>
                  <Img id={x.img} alt="" sizes="(max-width: 1023px) 92vw, 46vw" fill />
                </div>
              ))}
              <span className="monitor__label mono-cap" aria-hidden="true">Program</span>
              <span className="monitor__tc mono-cap" aria-hidden="true">{tcAt(head)}:00</span>
            </div>
            <div className="monitor__info">
              <p className="mono-cap monitor__count">{s.n} / {pad(N)} · Stage</p>
              <p className="monitor__title">{s.title}</p>
              <p className="monitor__body">{s.body}</p>
              <p className="mono-cap monitor__ref">Seen in — {s.ref}</p>
            </div>
          </div>

          <div className="timeline" role="group" aria-label="Process timeline">
            <div className="timeline__ruler" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => <span key={i}>{tcAt(i / 8)}</span>)}
            </div>
            <div className="timeline__tracks">
              <div className="track" aria-hidden="true"><span className="track__name">V2</span>
                <div className="track__lane">
                  {processStages.map((x, i) => (
                    <span key={x.n} className="clip clip--title" style={{ left: `${(i / N) * 100}%`, width: `${100 / N - 0.6}%` }}>{x.title}</span>
                  ))}
                </div>
              </div>
              <div className="track"><span className="track__name" aria-hidden="true">V1</span>
                <div className="track__lane">
                  {processStages.map((x, i) => (
                    <button
                      key={x.n}
                      className={`clip clip--video ${i === stage ? "is-active" : ""}`}
                      style={{ left: `${(i / N) * 100}%`, width: `${100 / N - 0.6}%`, ["--tone" as string]: clipTones[i] }}
                      onClick={() => cue(i)}
                      aria-pressed={i === stage}
                    >
                      <span>{x.n} {x.title}</span>
                    </button>
                  ))}
                </div>
              </div>
              {[1, 2].map((a) => (
                <div className="track" key={a} aria-hidden="true"><span className="track__name">A{a}</span>
                  <div className="track__lane track__lane--audio">
                    <svg viewBox="0 0 120 20" preserveAspectRatio="none">
                      {wave(a * 3.1).map((h, i) => <rect key={i} x={i} y={(1000 - h * 900) / 100} width="0.6" height={(h * 1800) / 100} />)}
                    </svg>
                  </div>
                </div>
              ))}
              <span className="playhead" style={{ left: `calc(3rem + (100% - 3rem) * ${head})` }} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <div className="wrap callsheet">
        <div className="callsheet__head">
          <Eyebrow>Call sheet</Eyebrow>
          <h3 className="h3">Skills &amp; kit</h3>
          <p>Away from the set and the content calendar, Reda paints and makes art — the same instinct for composition, by hand.</p>
        </div>
        <table className="callsheet__table">
          <caption className="sr-only">Skills and equipment</caption>
          <tbody>
            {[...skills, ...kit].map((g) => (
              <tr key={g.group}>
                <th scope="row">{g.group}</th>
                <td>{g.items.join(" · ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
