import { GwLogo } from "./logo";
import { PHONE, TEL, nav } from "./data";

export function GwFooter() {
  return (
    <footer className="gw-footer">
      <div className="gw-wrap gw-footer-grid">
        <div>
          <GwLogo size={44} tagline />
          <p className="gw-footer-text">
            Premium mobile car detailing for homes and offices across the Phoenix Valley, Arizona.
          </p>
        </div>
        <div>
          <p className="gw-footer-h">Quick links</p>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
            <li>
              <a href="#book">Book a detail</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="gw-footer-h">Talk to a human</p>
          <p className="gw-footer-phone">
            <a href={`tel:${TEL}`}>{PHONE}</a>
          </p>
          <p className="gw-footer-text">Monday to Saturday, 7am to 7pm</p>
          <p className="gw-footer-text">Fully insured (sample)</p>
        </div>
      </div>
      <div className="gw-wrap gw-footer-base">
        <span>&copy; 2026 GLOSSWORKS Mobile Detailing. Fictional brand, website design demo by BizBuzz.</span>
      </div>
    </footer>
  );
}
