"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Img from "./Img";
import { heroReel } from "@/content/site";
import { projects } from "@/content/projects";

const pad = (n: number) => String(n).padStart(2, "0");
const films = projects.filter((p) => p.act === "storyteller");

/** Full-bleed opening: rotating stills, REC/timecode slate, headline and the selected-films list. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1); // outgoing still stays visible underneath while the next one fades in
  const iRef = useRef(0);
  const [hold, setHold] = useState(false); // pause rotation while a film is hovered/focused
  const [paused, setPaused] = useState(false);

  // Intro timeline.
  useEffect(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.1 });
      tl.set("[data-reveal]", { autoAlpha: 1 })
        .fromTo(".hero__title .wi", { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 1.4, stagger: 0.08 }, 0.15)
        .fromTo(".hero__fade", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.07 }, 0.5)
        .fromTo(".hero__list li", { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 1, stagger: 0.06 }, 0.6);
    }, el);
    return () => ctx.revert();
  }, []);

  /** Switch stills only once the next image is decoded, so the crossfade never shows a half-painted frame. */
  const go = useCallback((n: number) => {
    if (n === iRef.current) return;
    const img = root.current?.querySelectorAll<HTMLImageElement>(".hero__slide img")[n];
    const commit = () => {
      if (n === iRef.current) return;
      setPrev(iRef.current);
      iRef.current = n;
      setI(n);
    };
    if (img?.decode) img.decode().then(commit, commit);
    else commit();
  }, []);

  // Rotate stills while the hero is visible.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPaused(true); return; }
    if (paused || hold) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (root.current) io.observe(root.current);
    const id = setInterval(() => { if (visible) go((iRef.current + 1) % heroReel.length); }, 5200);
    return () => { clearInterval(id); io.disconnect(); };
  }, [paused, hold, go]);

  // Running timecode (decorative).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const loop = (t: number) => {
      const f = Math.floor(((t - start) / 1000) * 25);
      if (tc.current) tc.current.textContent = `01:${pad(Math.floor(f / 1500) % 60)}:${pad(Math.floor(f / 25) % 60)}:${pad(f % 25)}`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const showFilm = (slug: string) => {
    const k = heroReel.findIndex((r) => r.slug === slug);
    if (k >= 0) { go(k); setHold(true); }
  };
  const cur = heroReel[i];

  return (
    <section className="hero" id="top" ref={root} data-hero tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        {heroReel.map((r, k) => (
          <div key={r.id} className={`hero__slide${k === i ? " is-active" : k === prev ? " is-leaving" : ""}`}>
            <Img id={r.id} alt="" sizes="100vw" priority={k === 0} fill />
          </div>
        ))}
        <div className="hero__shade" />
      </div>

      <div className="hero__inner wrap">
        <div className="hero__slate hero__fade" aria-hidden="true">
          <span className="rec"><i /> REC</span>
          <span ref={tc} className="tc">01:00:00:00</span>
          <span>{pad(i + 1)} / {pad(heroReel.length)}</span>
          <span className="hero__now">{cur.label}</span>
        </div>

        <div className="hero__main">
          <div className="hero__copy">
            <p className="hero__kicker hero__fade">Reda Fatma Mobin — Filmmaker · Screenwriter · Creative Strategist</p>
            <h1 className="hero__title" id="hero-title" data-reveal="split">
              <span className="w"><span className="wi">Stories</span></span>{" "}
              <span className="w"><span className="wi">that</span></span>{" "}
              <span className="w"><span className="wi">stay.</span></span>
            </h1>
            <p className="hero__lead hero__fade">
              Reda Fatma Mobin researches, writes, directs and shoots — documentaries, fiction and photo stories — and leads organic content for ISB Admissions.
            </p>
            <div className="hero__ctas hero__fade">
              <Link href="/work/gharq/" className="btn btn--red">Watch the Gharq trailer <span className="btn__icon" aria-hidden="true">▸</span></Link>
              <Link href="/#contact" className="btn btn--ghost">Get in touch <span className="btn__icon" aria-hidden="true">▸</span></Link>
            </div>
            <button className="hero__pause hero__fade" onClick={() => { setPaused((p) => !p); setHold(false); }} aria-pressed={paused}>
              {paused ? "Play reel" : "Pause reel"}
            </button>
          </div>

          <nav className="hero__list" aria-label="Selected work" onMouseLeave={() => setHold(false)}>
            <p className="hero__list-label hero__fade">Selected work</p>
            <ol>
              {films.map((p) => (
                <li key={p.slug} className={heroReel[i].slug === p.slug ? "is-active" : ""}>
                  <Link href={`/work/${p.slug}/`} onMouseEnter={() => showFilm(p.slug)} onFocus={() => showFilm(p.slug)} onBlur={() => setHold(false)}>
                    <span className="hero__list-n">{p.n}</span>
                    <span className="hero__list-title">{p.title}</span>
                    <span className="hero__list-cat">{p.format.split(" · ")[0]}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
