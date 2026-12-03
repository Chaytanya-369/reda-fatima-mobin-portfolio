import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="nf">
      <div className="wrap">
        <p className="mono-cap">Error 404 — Scene missing</p>
        <h1 className="nf__title">This frame <em>didn’t make the cut.</em></h1>
        <Link href="/" className="btn btn--red">Back to the beginning <span className="btn__icon" aria-hidden="true">▸</span></Link>
      </div>
    </section>
  );
}
