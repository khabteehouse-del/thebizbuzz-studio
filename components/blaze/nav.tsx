import { BzLogo } from "./logo";
import { PHONE, TEL, nav } from "./data";

export function BzNav() {
  return (
    <header className="bz-nav">
      <a href="#top" className="bz-nav-logo" aria-label="Blaze Pressure Co. home">
        <BzLogo height={40} tagline />
      </a>
      <nav className="bz-nav-links" aria-label="Main">
        {nav.map((n) => (
          <a key={n.href} href={n.href}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className="bz-btn bz-btn-fire bz-nav-call" href={`tel:${TEL}`}>
        <span>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
          <b>{PHONE}</b>
        </span>
      </a>
    </header>
  );
}
