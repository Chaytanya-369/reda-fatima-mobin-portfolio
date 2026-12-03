/** Section label in the slate style: ■ [ LABEL ] */
export default function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>
      <span className="eyebrow__sq" aria-hidden="true" />
      <span aria-hidden="true">[</span> {children} <span aria-hidden="true">]</span>
    </p>
  );
}
