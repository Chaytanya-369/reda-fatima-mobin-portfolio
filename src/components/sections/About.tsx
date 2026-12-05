import Link from "next/link";
import Img from "../Img";
import Split from "../Split";
import Eyebrow from "../Eyebrow";
import Rich from "../Rich";
import { dimensions } from "@/content/site";
import { copy } from "@/content/copy";

export default function About() {
  const a = copy.about;
  return (
    <section className="about s-sand" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="wrap">
        {/* Cinema screen — the studio-reel moment from the reference, carried by Reda's own frame. */}
        <figure className="screen" data-reveal="up">
          <div className="screen__bar" aria-hidden="true">
            <span className="rec"><i /> REC</span>
            <span>{a.screenLabel}</span>
            <span className="tc">01:00:12:04</span>
          </div>
          <div className="screen__stage">
            <div className="screen__picture">
              <Img id={a.screenImage.id} alt={a.screenImage.alt} sizes="(max-width: 900px) 92vw, 60vw" />
            </div>
            <figcaption className="screen__sub">{a.screenCaption}</figcaption>
          </div>
          <div className="screen__dash" aria-hidden="true"><i className="is-on" /><i /><i /><i /></div>
        </figure>

        <div className="about__grid">
          <div className="about__side">
            <Eyebrow>Meet Reda</Eyebrow>
            <figure className="about__portraits">
              <div className="about__portrait" data-reveal="image">
                <Img id={a.portrait.id} alt={a.portrait.alt} sizes="(max-width: 900px) 60vw, 26vw" />
              </div>
              <div className="about__portrait about__portrait--inset" data-reveal="image" data-delay="0.15">
                <Img id={a.portraitInset.id} alt={a.portraitInset.alt} sizes="(max-width: 900px) 40vw, 14vw" />
              </div>
              <figcaption className="mono-cap">{a.portraitsCaption}</figcaption>
            </figure>
          </div>

          <div className="about__main">
            <h2 id="about-title" className="h2"><Split text={a.heading} /></h2>
            <p className="about__lead" data-reveal="up"><Rich text={a.lead} /></p>
            <div className="about__body" data-reveal="stagger">
              {a.body.map((t, i) => <p key={i}><Rich text={t} /></p>)}
            </div>
            <Link href="/#work" className="btn btn--ink" data-reveal="fade">See the work <span className="btn__icon" aria-hidden="true">▸</span></Link>

            <ul className="dims" data-reveal="stagger">
              {dimensions.map((d, i) => (
                <li key={i} className="dims__item">
                  <span className="dims__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="dims__title">{d.title}</h3>
                  <p>{d.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
