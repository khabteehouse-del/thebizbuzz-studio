import { BzLogo } from "./logo";
import { PHONE, TEL, nav } from "./data";

export function BzFooter() {
  return (
    <footer className="bz-footer">
      <div className="bz-wrap bz-footer-grid">
        <div>
          <BzLogo height={52} tagline />
          <p className="bz-footer-text">
            Pressure washing and soft washing for homes and businesses across Tampa Bay, Florida.
          </p>
        </div>
        <div>
          <p className="bz-footer-h">Quick links</p>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
            <li>
              <a href="#quote">Free quote</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="bz-footer-h">Talk to a human</p>
          <p className="bz-footer-phone">
            <a href={`tel:${TEL}`}>{PHONE}</a>
          </p>
          <p className="bz-footer-text">Monday to Saturday, 7am to 7pm</p>
          <p className="bz-footer-text">Licensed and insured (sample)</p>
        </div>
      </div>
      <div className="bz-wrap bz-footer-base">
        <span>&copy; 2026 Blaze Pressure Co. Fictional brand, website design demo by BizBuzz.</span>
      </div>
    </footer>
  );
}
