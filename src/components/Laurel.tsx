/** A festival laurel wreath (pure SVG) framing the festival name. Decorative frame; text is real HTML. */
export default function Laurel({ festival, role, film, small }: { festival: string; role: string; film?: string; small?: boolean }) {
  const leaves = Array.from({ length: 11 }, (_, i) => i);
  const branch = (flip: boolean) => (
    <g transform={flip ? "translate(200 0) scale(-1 1)" : undefined}>
      <path d="M100 178 C 50 172, 18 128, 24 78 C 28 52, 40 34, 56 22" fill="none" stroke="currentColor" strokeWidth="2" />
      {leaves.map((i) => {
        const t = i / 10;
        const a = Math.PI * (0.56 + t * 0.84);
        const cx = Math.round((100 + Math.cos(a) * 76) * 10) / 10;
        const cy = Math.round((100 + Math.sin(a) * 80) * 10) / 10;
        const rot = (a * 180) / Math.PI + 90;
        return <ellipse key={i} cx={cx} cy={cy} rx="5" ry={12 - t * 3} transform={`rotate(${Math.round(rot - 35)} ${cx} ${cy})`} fill="currentColor" />;
      })}
    </g>
  );
  return (
    <figure className={`laurel ${small ? "laurel--sm" : ""}`}>
      <svg viewBox="0 0 200 190" aria-hidden="true" className="laurel__svg">{branch(false)}{branch(true)}</svg>
      <figcaption className="laurel__text">
        <span className="laurel__festival">{festival}</span>
        <span className="laurel__role">{role}</span>
        {film && <span className="laurel__film">{film}</span>}
      </figcaption>
    </figure>
  );
}
