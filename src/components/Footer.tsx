import Link from "next/link";
import { contact, nav, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer s-black">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="mono-cap">Filmmaker · Screenwriter · Creative Strategist</p>
            <p className="footer__name">{site.name}</p>
            <p className="footer__concept">{site.concept}</p>
          </div>
          <div className="footer__cols">
            <div>
              <p className="mono-cap">Contact</p>
              <ul>
                <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
                <li><a href={contact.phoneHref}>{contact.phoneDisplay}</a></li>
              </ul>
            </div>
            <div>
              <p className="mono-cap">Pages</p>
              <ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
            </div>
            <div>
              <p className="mono-cap">Follow</p>
              <ul>
                <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__end">
          <p className="mono-cap"><span className="rec"><i /></span> The End</p>
          <Link href="/#top" className="btn btn--ghost">Back to top <span className="btn__icon" aria-hidden="true">▴</span></Link>
        </div>
      </div>

      <p className="footer__wordmark" aria-hidden="true">{site.name}</p>

      <div className="wrap footer__legal mono-cap">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.headline}</span>
      </div>
    </footer>
  );
}
