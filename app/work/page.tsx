import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { WorkTiles } from "@/components/sections/work-tiles";
import { Button } from "@/components/shared/button";
import { PhotoBanner } from "@/components/shared/photo-banner";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Our work",
  description:
    "AI systems and client builds from BizBuzz: enterprise AI, autonomous agents, self-hosted RAG, clinical vision and inventory systems.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  /* Two groups, featured projects first inside each. */
  const lead = (list: typeof projects) => [...list.filter((p) => p.featured), ...list.filter((p) => !p.featured)];
  const client = lead(projects.filter((p) => p.kind === "client"));
  const own = lead(projects.filter((p) => p.kind === "product"));
  return (
    <div className="blog-cyan relative min-h-dvh pb-24 pt-32 md:pb-32 md:pt-48">
      <BreadcrumbSchema items={[{ name: "Work", path: "/work" }]} />
      <div className="shell relative z-10">
        <PhotoBanner
          label="Our work"
          title="Everything we have built and shipped"
          text="Client work and our own products. Point at a tile for the detail, or tap it on a phone."
          src="/images/banners/work-banner.jpg"
          alt="Three confident BizBuzz team members in front of a glowing globe and city skyline"
        />

        <section className="mt-14 md:mt-20" aria-labelledby="work-client">
          <h2 id="work-client" className="mb-8 text-2xl font-medium text-paper md:mb-12 md:text-3xl">
            Client work
          </h2>
          <WorkTiles items={client} />
        </section>

        <section className="mt-20 md:mt-28" aria-labelledby="work-own">
          <h2 id="work-own" className="mb-8 text-2xl font-medium text-paper md:mb-12 md:text-3xl">
            Own products
          </h2>
          <WorkTiles items={own} />
        </section>

        <div className="mt-16 flex justify-center">
          <Button href="/#contact" size="lg">
            Start a project
          </Button>
        </div>
      </div>
    </div>
  );
}
