import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { demos } from "@/data/demos";
import { WorkSwitch } from "@/components/sections/work-switch";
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
  /* Featured projects lead the page. */
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];
  return (
    <div className="blog-cyan relative min-h-dvh pb-24 pt-32 md:pb-32 md:pt-48">
      <BreadcrumbSchema items={[{ name: "Work", path: "/work" }]} />
      <div className="work-tone" aria-hidden />
      <div className="shell relative z-10">
        <PhotoBanner
          label="Our work"
          title="Everything we have built and shipped"
          text="AI systems first, then client builds. Point at a tile for the detail, or tap it on a phone."
          src="/images/banners/work-banner.jpg"
          alt="Three confident BizBuzz team members in front of a glowing globe and city skyline"
        />

        <div className="mt-14 md:mt-20">
          <WorkSwitch items={ordered} demos={demos} />
        </div>

        <div className="mt-16 flex justify-center">
          <Button href="/#contact" size="lg">
            Start a project
          </Button>
        </div>
      </div>
    </div>
  );
}
