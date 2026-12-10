import Link from "next/link";
import { footerGroups, site } from "@/data/site";
import { SocialLinks } from "@/components/shared/social-links";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-10 sm:grid-cols-2 md:gap-8 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.1fr]">
          <div>
            <p className="font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-paper sm:text-3xl md:text-4xl">
              Get found. Get built.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              {site.description}
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <p className="section-label">{group.title}</p>
              <ul className="mt-6 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="section-label">Contact</p>
            <ul className="mt-6 space-y-3">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
                >
                  WhatsApp {site.whatsapp.display}
                </a>
              </li>
              <li className="text-sm text-muted">
                {site.locations.join(", ")}
              </li>
            </ul>

            <div className="mt-6">
              <SocialLinks variant="list" />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <p>
              {year} {site.name}. All rights reserved.
            </p>
            <p className="text-muted/80">
              Website designed and operated by {site.name}.
            </p>
          </div>
          <div className="flex flex-col gap-1.5 md:items-end">
            <p>Karachi, Pakistan and Dubai, UAE. Serving the US.</p>
            <span className="flex gap-4">
              <Link href="/team/admin" rel="nofollow" className="text-muted/60 transition-colors hover:text-muted">
                Talent admin
              </Link>
              <Link href="/academy/console" rel="nofollow" className="text-muted/60 transition-colors hover:text-muted">
                Academy admin
              </Link>
            </span>
          </div>
        </div>
      </div>

      {/*
        The name at scale. Deliberately cropped by the viewport and sunk
        into the background, so it reads as a watermark rather than a
        heading competing with the content above it.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none px-6 md:px-12"
      >
        <p
          className="translate-y-[18%] whitespace-nowrap bg-clip-text text-center font-display text-[clamp(4rem,22vw,26rem)] font-medium leading-none tracking-[-0.055em] text-transparent"
          style={{
            /* Top stays the original faint grey, bottom ends on the brand cyan (#6de2fc) so it lifts slightly */
            backgroundImage:
              "linear-gradient(180deg, rgba(245,248,255,0.05) 0%, rgba(245,248,255,0.05) 22%, rgba(109,226,252,0.22) 55%, rgba(109,226,252,0.42) 82%)",
          }}
        >
          {site.name}
        </p>
      </div>
    </footer>
  );
}
