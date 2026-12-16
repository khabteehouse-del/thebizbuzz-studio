import { GwLogo } from "./logo";
import { PHONE, TEL, nav } from "./data";

export function GwNav() {
  return (
    <header className="gw-nav">
      <a href="#top" className="gw-nav-logo" aria-label="GLOSSWORKS home">
        <GwLogo size={36} tagline />
      </a>
      <nav className="gw-nav-links" aria-label="Main">
        {nav.map((n) => (
          <a key={n.href} href={n.href}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className="gw-btn gw-btn-chrome gw-nav-call" href={`tel:${TEL}`}>
        <span>{PHONE}</span>
      </a>
    </header>
  );
}
