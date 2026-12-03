import Link from "next/link";
import Split from "../Split";
import Eyebrow from "../Eyebrow";
import { articles, authorPage, fmtDate } from "@/content/writing";

export default function Writing() {
  const featured = articles.filter((a) => a.featured);
  const cards = featured.slice(0, 6);
  const rest = featured.slice(6);

  return (
    <section className="writing s-sand" id="writing" tabIndex={-1} aria-labelledby="writing-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow>Writing · ETBrandEquity · Jan 2022 – Jan 2023</Eyebrow>
            <h2 id="writing-title" className="h2"><Split text="Notes from the newsroom." italic={["newsroom."]} /></h2>
          </div>
          <div className="sec-head__side" data-reveal="up">
            <p>For a year at Brand Equity by The Economic Times (Times Internet), Reda reported on marketing, advertising and the business landscape of brands — from royal-themed campaigns to the economics of a blue tick.</p>
            <div className="btn-row">
              <Link href="/work/etbrandequity/" className="btn btn--ink">All {articles.length} articles <span className="btn__icon" aria-hidden="true">▸</span></Link>
              <a href={authorPage} target="_blank" rel="noopener noreferrer" className="btn btn--line">Author page <span className="btn__icon" aria-hidden="true">↗</span><span className="sr-only">(opens in a new tab)</span></a>
            </div>
          </div>
        </div>

        <ul className="notes" data-reveal="stagger">
          {cards.map((a) => (
            <li key={a.url}>
              <a href={a.url} target="_blank" rel="noopener noreferrer" className="note" data-cursor="Read">
                <span className="note__top mono-cap">
                  <span>{a.section}</span>
                  <time dateTime={a.date}>{fmtDate(a.date)}</time>
                </span>
                {a.exclusive && <span className="note__tag">Exclusive</span>}
                <span className="note__title">{a.title}</span>
                <span className="note__by mono-cap">By Reda Fatma Mobin · Read on ETBrandEquity <span aria-hidden="true">↗</span></span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        <ol className="notes-list" data-reveal="stagger">
          {rest.map((a) => (
            <li key={a.url}>
              <a href={a.url} target="_blank" rel="noopener noreferrer">
                <span className="mono-cap"><time dateTime={a.date}>{fmtDate(a.date)}</time></span>
                <span className="notes-list__title">{a.title}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens ETBrandEquity in a new tab)</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
