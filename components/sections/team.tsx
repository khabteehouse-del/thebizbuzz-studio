import Image from "next/image";
import type { Member } from "@/data/team";
import { partners, specialists } from "@/data/team";
import { Reveal } from "@/components/shared/reveal";
import { Orbs } from "@/components/shared/orbs";
import { HeroBanner } from "@/components/shared/hero-banner";
import dynamic from "next/dynamic";
import { SkillField } from "@/components/sections/skill-field";

/* Below the fold and only needed once a visitor reaches this row. Still server-rendered. */
const SpecialistCard = dynamic(() =>
  import("@/components/sections/specialist-card").then((m) => m.SpecialistCard)
);

/*
  Two rows, deliberately separated.

  Partners are the four founders and equity holders. Specialists work
  with the team but hold no ownership, and the layout must never imply
  otherwise: different heading, smaller cards, its own row.
*/

function Card({
  member,
  index,
}: {
  member: Member;
  index: number;
}) {
  return (
    <Reveal delay={index * 0.06}>
      <div className="group flex items-center gap-5 sm:gap-7">
        <div className="team-photo relative h-40 w-32 shrink-0 overflow-hidden rounded-2xl border border-line bg-paper/[0.03] sm:h-56 sm:w-44">
          {member.image ? (
            <Image
              src={member.image}
              alt={member.name}
              fill
              sizes="(min-width: 640px) 176px, 128px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-display text-xl font-medium text-paper/20">
                {member.name
                  .split(" ")
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")}
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0 break-words">
          <h3 className="font-display text-lg font-medium tracking-[-0.01em] text-paper">
            {member.name}
          </h3>
          <p className="mt-1 text-[13px] leading-snug text-accent-soft">
            {member.role}
          </p>
          {/* No line clamp: on a phone the text column is narrow, and a clamp
              was cutting longer descriptions mid-sentence. */}
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {member.focus}
          </p>

          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-paper/60 transition-colors duration-200 hover:text-paper"
            >
              LinkedIn
              <span className="h-px w-4 bg-accent" />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function Team({ page = false }: { page?: boolean }) {
  return (
    <section
      id="team"
      className={`relative overflow-hidden bg-ocean ${page ? "min-h-dvh pb-24 pt-32 md:pb-32 md:pt-48" : "py-14 md:py-20"}`}
    >
      <Orbs tone="mixed" intensity={0.95} />

      <div className="shell relative z-10">
        {page ? (
          <HeroBanner
            src="/images/hero/banner.webp"
            mobileSrc="/images/hero/banner-mobile.webp"
            alt="The BizBuzz founders in the control room"
            position="60% 30%"
            className="flex min-h-[30rem] items-end p-6 sm:p-10 md:min-h-[34rem] md:p-14"
          >
            <div className="hero-seq">
              <p className="section-label">Who we are</p>
              <h1 className="mt-6 max-w-2xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-paper sm:text-4xl md:text-6xl">
                A small team, not a set of departments
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/80">
                A small team who each run their own side of the work, and the
                specialists we bring in for the parts that need them.
              </p>
            </div>
          </HeroBanner>
        ) : (
        <Reveal>
          <p className="section-label">Who we are</p>
          <h2 className="mt-7 max-w-2xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-paper sm:text-4xl md:text-6xl">
            A small team, not a set of departments
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            A small team who each run their own side of the work, and the
            specialists we bring in for the parts that need them.
          </p>
        </Reveal>
        )}

        <div className="mt-10 grid gap-x-12 gap-y-7 md:mt-12 md:grid-cols-2">
          {partners.map((member, index) => (
            <Card key={member.id} member={member} index={index} />
          ))}
        </div>

        {specialists.length > 0 && (
          <div className="mt-12 border-t border-line pt-10 md:mt-14">
            <Reveal>
              <p className="section-label">Working with us</p>
            </Reveal>

            <div className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
              {specialists.map((member, index) => (
                <Card
                  key={member.id}
                  member={member}
                  index={index}
                />
              ))}
              {specialists.length % 2 === 1 && <SkillField index={specialists.length} />}
              <SpecialistCard index={specialists.length} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
