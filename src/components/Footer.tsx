import Link from "next/link";
import { NAV, LINKS } from "@/content/site";
import { RdjMark, SolMark } from "./brand/Marks";

export default function Footer() {
  return (
    <footer className="footer" data-theme="dark">
      <div className="footer__top">
        <div className="footer__brand">
          <RdjMark className="footer__mark" title="RdJ" />
          <p className="footer__claim">
            Uma marca carioca de encontros.
            <br />
            <em>Do sol em diante.</em>
          </p>
        </div>

        <div className="footer__cols">
          <div>
            <p className="eyebrow">Navegar</p>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Acompanhar</p>
            <ul>
              <li><a href={LINKS.instagram} target="_blank" rel="noopener">Instagram</a></li>
              <li><a href={LINKS.tiktok} target="_blank" rel="noopener">TikTok</a></li>
              {LINKS.whatsapp && <li><a href={LINKS.whatsapp} target="_blank" rel="noopener">WhatsApp</a></li>}
              <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow">Temporada 2027</p>
            <ul>
              <li>Esquenta RdJ · 09.01</li>
              <li>Verão RdJ · 16.01</li>
              <li><a href={LINKS.zig} target="_blank" rel="noopener">Ingressos na Zig Tickets</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__giant" aria-hidden="true">
        <span>Do sol</span>
        <SolMark className="footer__sol" />
        <span>em diante</span>
      </div>

      <div className="footer__bottom">
        <p>© 2026 RdJ. Rio de Janeiro.</p>
        <p>
          Powered by <a href={LINKS.bent} target="_blank" rel="noopener">BENT Agência</a>
        </p>
      </div>
    </footer>
  );
}
