import Link from "next/link";
import Img from "../Img";
import Split from "../Split";
import Eyebrow from "../Eyebrow";
import NowShowing from "../NowShowing";
import { projects, categories } from "@/content/projects";
import { organisations } from "@/content/site";

export default function Work() {
  const strategy = projects.filter((p) => p.act === "strategist");

  return (
    <section className="work" id="work" tabIndex={-1} aria-labelledby="work-title">
      {/* Act I — films, screenplays, photographs */}
      <div className="s-black">
        <NowShowing />
      </div>

      {/* Disciplines as clapperboards — each opens the Index filtered to that category */}
      <div className="slates s-sand">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Eyebrow>Disciplines</Eyebrow>
              <h2 className="h2"><Split text="Seven ways to tell a story." italic={["story."]} /></h2>
            </div>
            <div className="sec-head__side" data-reveal="up">
              <p>From documentary to the newsroom — every project sits in one of seven categories. Pick a slate to open the index.</p>
              <Link href="/#index" className="btn btn--ink">Open the index <span className="btn__icon" aria-hidden="true">▸</span></Link>
            </div>
          </div>

          <ul className="slates__grid" data-reveal="stagger">
            {categories.map((c, i) => {
              const n = projects.filter((p) => p.category === c.key).length;
              return (
                <li key={c.key}>
                  <Link href={`/?cat=${c.key}#index`} className="slate" data-cursor="Open">
                    <span className="slate__stick" aria-hidden="true" />
                    <span className="slate__body">
                      <span className="slate__table" aria-hidden="true">
                        <span><em>Scene</em>{String(i + 1).padStart(2, "0")}</span>
                        <span><em>Take</em>{n}</span>
                        <span><em>Roll</em>RFM</span>
                      </span>
                      <span className="slate__title">{c.label}</span>
                      <span className="slate__foot">
                        <span>{c.key.replace("-", " ")}</span>
                        <span>{n} {n === 1 ? "project" : "projects"}</span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Act II — the strategist */}
      <div className="assoc s-black">
        <div className="wrap">
          <div className="assoc__grid">
            <div className="assoc__copy">
              <Eyebrow light>In association with</Eyebrow>
              <h2 className="h2"><Split text="Where the work gets made." italic={["made."]} /></h2>
              <p className="assoc__statement" data-reveal="up">
                Content, told on a deadline. Reda leads organic content strategy for ISB Admissions — and shoots and edits <strong>around 70%</strong> of what goes live herself.
              </p>
            </div>
            <div className="roll" aria-label="Organisations">
              <ul className="roll__track">
                {[...organisations, ...organisations].map((o, i) => (
                  <li key={i} aria-hidden={i >= organisations.length || undefined}>{o}</li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="crew" data-reveal="stagger">
            {strategy.map((p) => (
              <li key={p.slug} style={{ ["--accent" as string]: p.accent }}>
                <Link href={`/work/${p.slug}/`} className="crew__card" data-cursor="View">
                  <span className="crew__meta mono-cap"><span>{p.n}</span><span>{categoryLabel(p.category)}</span></span>
                  <span className="crew__img"><Img id={p.cover.id} alt={p.cover.alt} sizes="(max-width: 700px) 90vw, 24vw" fill /></span>
                  <span className="crew__title">{p.title}</span>
                  <span className="crew__role mono-cap">{p.format}</span>
                  <span className="crew__sum">{p.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function categoryLabel(k: string) {
  return categories.find((c) => c.key === k)?.label ?? k;
}
