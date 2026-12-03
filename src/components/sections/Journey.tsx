import Split from "../Split";
import Eyebrow from "../Eyebrow";

/**
 * Career path set as a screenplay page. Scene headings and action lines only —
 * every line restates a fact from the portfolio; there is no invented dialogue.
 */
const scenes = [
  { slug: "INT. ELECTRONICS & COMMUNICATION ENGINEERING — DAY", action: "Reda studies Electronics and Communication Engineering. A passion for both the arts and STEM keeps pulling her towards stories." },
  { slug: "INT. AJK MCRC, JAMIA MILLIA ISLAMIA — DAY", action: "She changes course and studies Mass Communication." },
  { slug: "INT. ETBRANDEQUITY, THE ECONOMIC TIMES — JAN 2022", action: "Her media journey begins. For a year she reports on marketing, advertising and the business of brands." },
  { slug: "INT. NERDNERDY EDUCATION · MEDIZYN CARE — CONTINUOUS", action: "Two years in social media marketing. At NerdNerdy Education: short-form content for engagement and reach, and research-led posts." },
  { slug: "INT. INDIAN SCHOOL OF BUSINESS — PRESENT DAY", action: "Assistant Manager, Marketing & Communications. She leads organic content for the Admissions channels — ideating, scripting, shooting, editing and publishing." },
];

export default function Journey() {
  return (
    <section className="journey s-sand" aria-labelledby="journey-title">
      <div className="wrap journey__grid">
        <div className="journey__head">
          <Eyebrow>Journey</Eyebrow>
          <h2 id="journey-title" className="h2"><Split text="The story so far." italic={["so", "far."]} /></h2>
          <p className="journey__note" data-reveal="up">Told in screenplay format. Every scene is from her portfolio.</p>
        </div>

        <article className="script" data-reveal="up" aria-label="Career path, written as a screenplay page">
          <p className="script__page" aria-hidden="true">Page 01</p>
          <p className="script__trans script__trans--left">FADE IN:</p>
          {scenes.map((s, i) => (
            <div key={s.slug} className="script__scene">
              <p className="script__slug"><span className="script__num" aria-hidden="true">{i + 1}</span>{s.slug}</p>
              <p className="script__action">{s.action}</p>
              {i < scenes.length - 1 && <p className="script__trans">CUT TO:</p>}
            </div>
          ))}
          <p className="script__trans">TO BE CONTINUED.</p>
        </article>
      </div>
    </section>
  );
}
