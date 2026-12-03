import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Img from "@/components/Img";
import Split from "@/components/Split";
import CaseBlocks from "@/components/CaseBlocks";
import Laurel from "@/components/Laurel";
import { projects, getProject, nextProject, categories } from "@/content/projects";
import { getMedia } from "@/lib/media";
import { site, SITE_URL } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const cover = getMedia(p.cover.id);
  const img = `${cover.src}-${cover.widths[cover.widths.length - 1]}.webp`;
  return {
    title: `${p.title} — ${p.format}`,
    description: p.summary,
    alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: `/work/${p.slug}/` } : undefined,
    openGraph: { title: `${p.title} — ${site.name}`, description: p.summary, url: `${SITE_URL}/work/${p.slug}/`, images: [{ url: img, width: cover.width, height: cover.height, alt: p.cover.alt }] },
    twitter: { card: "summary_large_image", title: `${p.title} — ${site.name}`, description: p.summary, images: [img] },
  };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = nextProject(p.slug);
  const cover = getMedia(p.cover.id);
  const cat = categories.find((c) => c.key === p.category)?.label;
  const bg = backdrop[p.slug];
  const lead = p.blocks.find((b) => b.type === "lead");
  const rest = p.blocks.filter((b) => b !== lead);
  const isFilm = p.act === "storyteller" && p.category !== "photography";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": p.act === "storyteller" ? "CreativeWork" : "Article",
    name: p.title,
    headline: p.title,
    description: p.summary,
    genre: cat,
    creator: { "@type": "Person", name: site.name },
    url: `${SITE_URL}/work/${p.slug}/`,
  };

  return (
    <article className={`cs ${p.act === "strategist" ? "cs--strategist" : ""}`} style={{ ["--accent" as string]: p.accent }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Title card */}
      <header className={`cs-hero s-black ${bg ? "cs-hero--bg" : ""}`}>
        {bg && (
          <div className="cs-hero__bg" aria-hidden="true">
            <div data-parallax="0.06" className="cs-hero__bg-inner"><Img id={bg} alt="" sizes="100vw" priority fill /></div>
          </div>
        )}
        <div className="wrap cs-hero__inner">
          <nav className="cs-hero__crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/#index"><span aria-hidden="true">← </span>Index</Link></li>
              <li aria-hidden="true" className="cs-hero__sep">&gt;</li>
              <li><span aria-current="page">{p.title}</span></li>
            </ol>
          </nav>
          <div className="cs-hero__bottom">
            <div>
              <p className="cs-hero__kicker mono-cap" data-reveal="fade">{p.n} · {cat} · {p.format}</p>
              <h1 className="cs-hero__title"><Split text={p.title} /></h1>
              <p className="cs-hero__summary" data-reveal="up">{p.summary}</p>
            </div>
            <p className="cs-hero__n" aria-hidden="true">{p.n}</p>
          </div>
        </div>
      </header>

      {/* Poster + synopsis / credits / recognition */}
      <section className="cs-sheet s-sand" aria-label="Synopsis and credits">
        <div className="wrap cs-sheet__grid">
          <figure className="poster">
            <div className="poster__img" data-reveal="image">
              <Img id={posterImg[p.slug]?.id ?? p.cover.id} alt={posterImg[p.slug]?.alt ?? p.cover.alt} sizes="(max-width: 900px) 92vw, 40vw" priority={!bg} />
            </div>
            <figcaption className="poster__cap">
              <span className="poster__title">{p.title}</span>
              <span className="mono-cap">{cat} · Reda Fatima Mobin</span>
            </figcaption>
          </figure>

          <div className="cs-sheet__info">
            {lead && lead.type === "lead" && (
              <div className="cs-field">
                <h2 className="cs-field__label">Synopsis</h2>
                <p className="cs-synopsis" data-reveal="up">{lead.text}</p>
              </div>
            )}

            <div className="cs-field">
              <h2 className="cs-field__label">Credits</h2>
              <dl className="cs-credits" data-reveal="stagger">
                <div><dt>Format</dt><dd>{p.format}</dd></div>
                <div><dt>Reda’s role</dt><dd>{p.role.join(", ")}</dd></div>
                {p.credit && <div className="cs-credits__wide"><dt>Credit</dt><dd>{p.credit}</dd></div>}
              </dl>
            </div>

            {p.recognition && (
              <div className="cs-field">
                <h2 className="cs-field__label">Recognition</h2>
                <ul className="cs-laurels">
                  {p.recognition.map((r) => {
                    const [role, festival] = r.split(" — ");
                    return <li key={r}><Laurel small festival={festival ?? r} role={festival ? role : "Selection"} /></li>;
                  })}
                </ul>
              </div>
            )}

            {p.links && (
              <div className="cs-field">
                <h2 className="cs-field__label">{isFilm ? "Watch" : "Watch / read"}</h2>
                <div className="cs-links">
                  {p.links.map((l, k) => {
                    const external = l.href.startsWith("http");
                    return (
                      <span key={l.href} className="cs-links__item">
                        <a href={l.href} className={`btn ${k === 0 ? "btn--red" : "btn--ink"}`} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                          {l.label} <span className="btn__icon" aria-hidden="true">{external ? "↗" : "▸"}</span>
                          {external && <span className="sr-only">(opens in a new tab)</span>}
                        </a>
                        {l.note && <span className="cs-links__note">{l.note}</span>}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="cs-body s-dark">
        <div className="wrap cs-body__inner">
          <CaseBlocks blocks={rest} />
        </div>
      </div>

      <Link href={`/work/${next.slug}/`} className="cs-next" data-cursor="Next" style={{ ["--accent" as string]: next.accent }}>
        <div className="cs-next__media" aria-hidden="true">
          <Img id={backdrop[next.slug] ?? next.cover.id} alt="" sizes="100vw" fill />
        </div>
        <div className="cs-next__text wrap">
          <p className="mono-cap">Next project — {next.n}</p>
          <p className="cs-next__title">{next.title} <span className="cs-next__play" aria-hidden="true">▶</span></p>
          <p className="mono-cap">{next.format}</p>
        </div>
      </Link>
    </article>
  );
}

/** Real posters, where one exists, take the poster slot. */
const posterImg: Record<string, { id: string; alt: string }> = {
  gharq: { id: "gharq-poster", alt: "Gharq film poster: a young man stands in a boat on the Yamuna, with festival laurels for Janakpur and Nagpur" },
};

/** Wide stills used behind the title card (films only; strategy work uses a plain title card). */
const backdrop: Record<string, string> = {
  gharq: "gharq-diver",
  crossroads: "crossroads-stretch",
  fitoor: "fitoor-turban",
  "on-the-loose": "otl-highfive",
  saayah: "saayah-still",
  abhaav: "photo-jewellery",
};
