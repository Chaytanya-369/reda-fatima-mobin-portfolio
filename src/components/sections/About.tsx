import Link from "next/link";
import Img from "../Img";
import Split from "../Split";
import Eyebrow from "../Eyebrow";
import { dimensions } from "@/content/site";

export default function About() {
  return (
    <section className="about s-sand" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="wrap">
        {/* Cinema screen — the studio-reel moment from the reference, carried by Reda's own frame. */}
        <figure className="screen" data-reveal="up">
          <div className="screen__bar" aria-hidden="true">
            <span className="rec"><i /> REC</span>
            <span>Reda Fatima Mobin — Showreel</span>
            <span className="tc">01:00:12:04</span>
          </div>
          <div className="screen__stage">
            <div className="screen__picture">
              <Img id="fitoor-forest" alt="Still from Fitoor: a couple walks through a sunlit grove" sizes="(max-width: 900px) 92vw, 60vw" />
            </div>
            <figcaption className="screen__sub">Documentaries, screenplays, photographs.</figcaption>
          </div>
          <div className="screen__dash" aria-hidden="true"><i className="is-on" /><i /><i /><i /></div>
        </figure>

        <div className="about__grid">
          <div className="about__side">
            <Eyebrow>Meet Reda</Eyebrow>
            <figure className="about__portraits">
              <div className="about__portrait" data-reveal="image">
                <Img id="portrait-gallery" alt="Reda Fatima Mobin standing in a gallery beside an abstract painting, wearing a long dark coat" sizes="(max-width: 900px) 60vw, 26vw" />
              </div>
              <div className="about__portrait about__portrait--inset" data-reveal="image" data-delay="0.15">
                <Img id="portrait-camera" alt="Reda behind a Panasonic broadcast camera on a tripod, framing a shot outdoors" sizes="(max-width: 900px) 40vw, 14vw" />
              </div>
              <figcaption className="mono-cap">On and off set</figcaption>
            </figure>
          </div>

          <div className="about__main">
            <h2 id="about-title" className="h2"><Split text="Trained as an engineer. Drawn to stories." italic={["stories."]} /></h2>
            <p className="about__lead" data-reveal="up">
              Reda Fatima Mobin is a filmmaker, screenwriter and content strategist — currently an Assistant Manager in Marketing &amp; Communications at the Indian School of Business.
            </p>
            <div className="about__body" data-reveal="stagger">
              <p>Driven by a passion for both the arts and STEM, she moved from Electronics and Communication Engineering to study Mass Communication at AJK MCRC, Jamia Millia Islamia.</p>
              <p>Her media journey began at ETBrandEquity by The Economic Times, followed by two years in social media marketing with brands such as NerdNerdy Education and Medizyn Care.</p>
              <p>She is drawn to documentary filmmaking — her short films have been making festival rounds — and is equally interested in fiction, especially thriller and suspense-driven stories. Outside of work, she turns to art, painting and anything that sparks creativity.</p>
            </div>
            <Link href="/#work" className="btn btn--ink" data-reveal="fade">See the work <span className="btn__icon" aria-hidden="true">▸</span></Link>

            <ul className="dims" data-reveal="stagger">
              {dimensions.map((d, i) => (
                <li key={d.key} className="dims__item">
                  <span className="dims__n" aria-hidden="true">0{i + 1}</span>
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
