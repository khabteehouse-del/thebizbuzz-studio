"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { LineReveal } from "@/components/shared/line-reveal";
import { RiseIn } from "@/components/shared/rise-in";

/*
  The fork. The most important section on the page.

  A clinic owner and a scaling startup want different things at very
  different budgets. Showing both everything loses both. Two doors, near
  the top, so each visitor knows within one scroll which half is theirs.

  Each panel carries its own destination anchor, its own icon, an
  oversized track numeral, and a concrete next step at the bottom.

  Anchor characters: woman outside the left edge of the first card
  pointing right into it, man outside the right edge of the second
  card pointing left into it. Desktop only, no room on mobile/tablet.
*/

type IconProps = { size?: number; strokeWidth?: number };

/*
  The two track icons, drawn here instead of imported so their parts can
  move on their own. Same shapes as the lucide MapPin and Layers they
  replace. All motion is transform and opacity in globals.css (.pin-*,
  .layer-*), looping, and off under reduced motion.

  Pin: hops, lands, and a ripple spreads from its tip.
  Layers: the top and bottom sheets slide apart, then stack back.
*/
function AnimatedPin({ size = 19, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
      aria-hidden="true"
    >
      <ellipse className="pin-ripple" cx="12" cy="22" rx="4" ry="1.2" />
      <g className="pin-body">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle className="pin-dot" cx="12" cy="10" r="3" />
      </g>
    </svg>
  );
}

function AnimatedLayers({ size = 19, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
      aria-hidden="true"
    >
      <path
        className="layer-top"
        d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"
      />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
      <path className="layer-bot" d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    </svg>
  );
}

const doors = [
  {
    id: "studio",
    numeral: "01",
    icon: AnimatedLayers,
    eyebrow: "Brand and AI",
    title: "For growing brands",
    line: "Brand, product and AI infrastructure, designed together.",
    body: "For companies past their first version. Identity, web and product surfaces and AI systems, scoped against written acceptance criteria and built to production standard, not demo standard.",
    points: [
      "AI-integrated solutions",
      "Web and product design",
      "Growth marketing",
      "Brand identity and creative",
    ],
    footnote: "Scoped projects with written acceptance criteria and a phase schedule up front",
    tool: null,
    cta: "See studio services",
    href: "#services",
    mark: "#8b9dfa",
    tint: "#151a38",
    tintHover: "#1e2652",
  },
  {
    id: "local",
    numeral: "02",
    icon: AnimatedPin,
    eyebrow: "Local growth",
    title: "For local businesses",
    line: "Own the map pack for what people near you actually search.",
    body: "Clinics, salons, restaurants, showrooms and shops. Profile, citations, reviews and a site that converts, run as one system and reported on calls, direction requests and bookings.",
    points: [
      "Google Business Profile",
      "Local search and maps",
      "Reviews and reputation",
      "Websites that convert",
    ],
    footnote: "Monthly retainers, priced for local business",
    tool: { label: "Free Google listing check", href: "/tools/gbp-check" },
    cta: "See local services",
    href: "/services/search-and-local-growth",
    mark: "#4fd1c5",
    tint: "#0d2a2b",
    tintHover: "#123c3d",
  },
];

/* A figure standing on a slim levitating drum with a glowing band (large screens only). */
function AnchorFigure({
  src,
  side,
  inside = false,
}: {
  src: string;
  side: "left" | "right";
  /* inside: sits in the card on phones and tablets; otherwise stands beside the cards on large screens */
  inside?: boolean;
}) {
  const delay = side === "left" ? "0s" : "-1.2s";
  /* Curved bottom edge shared by the drum body and its glowing band */
  const curve = "0 0 50% 50% / 0 0 9px 9px";

  return (
    <div
      aria-hidden="true"
      className={
        inside
          ? "pointer-events-none relative z-10 h-[215px] w-[112px] shrink-0 self-end lg:hidden"
          : `pointer-events-none absolute bottom-0 z-20 hidden h-[330px] w-[140px] lg:block xl:h-[370px] xl:w-[160px] ${
              side === "left" ? "-left-8 xl:-left-28" : "-right-8 xl:-right-28"
            }`
      }
    >
      {/* Light on the ground below the drum */}
      <span
        className="anchor-ground absolute -bottom-2 left-1/2 h-3 w-[80%] -translate-x-1/2 rounded-[50%] bg-[#4ea3ec] blur-[10px]"
        style={{ animationDelay: delay }}
      />

      <div className="anchor-bob absolute inset-0" style={{ animationDelay: delay }}>
        {/* The drum: slim cylinder, lit in the middle, dark at the edges */}
        <div className="absolute bottom-0 left-1/2 h-[30px] w-[96%] -translate-x-1/2">
          {/* Side wall */}
          <span
            className="absolute inset-x-0 bottom-0 h-[24px]"
            style={{
              borderRadius: curve,
              background:
                "linear-gradient(90deg, #040d1c 0%, #0d3466 28%, #1a5cae 50%, #0d3466 72%, #040d1c 100%)",
              boxShadow: "0 8px 22px -2px rgba(30,127,214,0.65)",
            }}
          />
          {/* Glowing band around the middle of the side wall */}
          <span
            className="absolute inset-x-0 bottom-[7px] h-[9px]"
            style={{
              borderRadius: curve,
              borderBottom: "2px solid #bfe9ff",
              background:
                "linear-gradient(180deg, rgba(124,212,255,0) 0%, rgba(124,212,255,0.55) 100%)",
              boxShadow:
                "0 3px 9px rgba(124,212,255,0.9), 0 0 18px rgba(78,163,236,0.7)",
            }}
          />
          {/* Light segments that travel around the side wall, so the sides turn while the top stays still */}
          <span
            className="anchor-spin absolute inset-x-0 bottom-[7px] h-[9px]"
            style={{
              borderRadius: curve,
              backgroundImage:
                "linear-gradient(90deg, transparent 0%, transparent 55%, rgba(225,246,255,0.95) 55%, rgba(225,246,255,0.95) 72%, transparent 72%)",
              backgroundSize: "26px 100%",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%)",
              maskImage:
                "linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%)",
            }}
          />
          {/* Top face */}
          <span
            className="absolute inset-x-0 top-0 h-[13px] rounded-[50%]"
            style={{
              background:
                "radial-gradient(ellipse at 50% 45%, #e3f5ff 0%, #6fbdf5 45%, #1e7fd6 100%)",
              boxShadow:
                "0 0 12px 1px rgba(124,212,255,0.85), inset 0 -2px 3px rgba(10,40,80,0.45)",
            }}
          />
          {/* Thin ring on the top face for the futuristic look */}
          <span
            className="absolute inset-x-[12%] top-[3px] h-[7px] rounded-[50%]"
            style={{ border: "1px solid rgba(255,255,255,0.7)" }}
          />
        </div>

        {/* Soft shadow where the feet touch the platform */}
        <span className="absolute bottom-[19px] left-1/2 h-[9px] w-[36%] -translate-x-1/2 rounded-[50%] bg-black/50 blur-[3px]" />

        {/* The figure stands in front of the top face, soles at its middle */}
        <div className="absolute inset-x-0 bottom-[21px] top-0">
          <Image
            src={src}
            alt=""
            fill
            className="object-contain object-bottom opacity-90"
            sizes="160px"
          />
        </div>
      </div>
    </div>
  );
}

/*
  First fully opaque section on the page. The fixed hero video ends
  here: this background covers it for everything below.
*/
export function Tracks() {
  return (
    <section id="tracks" className="relative z-10 bg-ink pb-16 pt-16 md:pb-32 md:pt-16">
      <div className="shell relative z-10">
        <Reveal>
          <p className="section-label">Two ways in</p>
          <h2 className="mt-7 max-w-3xl font-display text-[1.75rem] font-medium leading-[1.15] tracking-[-0.03em] text-paper sm:text-3xl md:text-5xl">
            <LineReveal text="Two practices, one standard of work." />
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-6 md:grid-cols-2 md:gap-8">
          <AnchorFigure
            src="/images/anchor/women-anchor-v3.png"
            side="left"
          />
          <AnchorFigure src="/images/anchor/man-anchor-v2.png" side="right" />

          {doors.map((door, index) => {
            const Icon = door.icon;

            return (
              <Reveal
                key={door.id}
                from={index === 0 ? "left" : "right"}
                delay={index * 0.55}
              >
                <RiseIn className="h-full" delay={index * 0.35}>
                <div
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 sm:p-7 md:p-12"
                  style={{
                    backgroundColor: door.tint,
                    borderColor: `${door.mark}33`,
                  }}
                >
                  {/* The whole card opens its section. The listing check below is its own link on top. */}
                  <Link
                    href={door.href}
                    aria-label={`${door.cta}: ${door.title}`}
                    className="absolute inset-0 z-[1]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -top-8 select-none font-display text-[7rem] font-medium leading-none tracking-[-0.05em] transition-opacity duration-500 group-hover:opacity-20 sm:text-[11rem] md:text-[15rem]"
                    style={{ color: door.mark, opacity: 0.09 }}
                  >
                    {door.numeral}
                  </span>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-24 bottom-[-30%] h-80 w-80 rounded-full blur-[90px] transition-opacity duration-500 group-hover:opacity-40"
                    style={{
                      background: `radial-gradient(circle, ${door.mark} 0%, transparent 70%)`,
                      opacity: 0.2,
                    }}
                  />

                  <div className="pointer-events-none relative z-[2] flex h-full flex-col">
                    <div className="flex items-center gap-4">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-[3px] border transition-colors duration-500"
                        style={{
                          borderColor: `${door.mark}55`,
                          color: door.mark,
                        }}
                      >
                        <Icon size={19} strokeWidth={1.6} />
                      </span>
                      <p
                        className="text-xs uppercase tracking-[0.14em]"
                        style={{ color: door.mark, opacity: 0.85 }}
                      >
                        {door.eyebrow}
                      </p>
                    </div>

                    <h3 className="mt-5 font-display md:mt-8 text-2xl font-medium leading-[1.15] tracking-[-0.025em] text-paper sm:text-3xl md:text-4xl">
                      {door.title}
                    </h3>

                    <p className="mt-3 max-w-sm font-display text-lg leading-snug md:mt-4 text-paper/80 md:text-xl">
                      {door.line}
                    </p>

                    <p className="mt-3 max-w-md text-sm leading-snug text-paper/55 md:mt-5 md:leading-relaxed">
                      {door.body}
                    </p>

                    <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] gap-x-2 border-t border-paper/10 pt-4 md:mt-9 md:pt-8 lg:block">
                    <div className="min-w-0">
                    <ul className="grid gap-2 md:gap-2.5">
                      {door.points.map((point, pointIndex) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-paper/70"
                        >
                          <span
                            aria-hidden="true"
                            className="dash-glow mt-2 h-px w-3 shrink-0"
                            style={
                              {
                                backgroundColor: door.mark,
                                "--mark": door.mark,
                                "--i": pointIndex,
                              } as React.CSSProperties
                            }
                          />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-xs leading-snug text-paper/65 md:mt-8 md:leading-relaxed">
                      {door.footnote}
                    </p>

                    {door.tool && (
                      <Link
                        href={door.tool.href}
                        className="pointer-events-auto relative z-10 mt-3 inline-flex w-fit items-center gap-2 rounded-[2px] border px-3 py-2 text-xs transition-colors duration-300 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 md:mt-5"
                        style={{
                          borderColor: `${door.mark}55`,
                          color: door.mark,
                        }}
                      >
                        {door.tool.label}
                      </Link>
                    )}
                    </div>

                    {/* Phones and tablets: the figure stands on its platform inside the card */}
                    <AnchorFigure
                      inside
                      src={
                        index === 0
                          ? "/images/anchor/women-anchor-left-v1.png"
                          : "/images/anchor/man-anchor-v2.png"
                      }
                      side={index === 0 ? "left" : "right"}
                    />
                    </div>

                    <span
                      className="mt-auto flex items-center gap-3 pt-4 text-xs uppercase tracking-[0.12em] text-paper md:pt-8"
                    >
                      {door.cta}
                      <span
                        className="h-px w-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-12"
                        style={{ backgroundColor: door.mark }}
                      />
                    </span>
                  </div>
                </div>
                </RiseIn>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
