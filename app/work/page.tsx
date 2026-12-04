import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { demos } from "@/data/demos";
import { WorkSwitch } from "@/components/sections/work-switch";
import { Button } from "@/components/shared/button";
import Image from "next/image";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Our work",
  description:
    "AI systems and client builds from BizBuzz: enterprise AI, autonomous agents, self-hosted RAG, clinical vision and inventory systems.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="blog-cyan relative min-h-dvh pb-24 pt-32 md:pb-32 md:pt-48">
      <BreadcrumbSchema items={[{ name: "Work", path: "/work" }]} />
      <div className="work-tone" aria-hidden />
      <div className="shell relative z-10">
        <div className="relative isolate overflow-hidden rounded-3xl border border-line p-6 sm:p-10 md:flex md:min-h-[26rem] md:items-center md:p-14">
          <Image
            src="/images/banners/work-banner-mobile.jpg"
            alt="Three confident BizBuzz team members in front of a glowing globe and city skyline"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover md:hidden"
          />
          <Image
            src="/images/banners/work-banner.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1280px) 1240px, 100vw"
            className="-z-20 hidden object-cover md:block"
            style={{ objectPosition: "100% 50%" }}
          />
          {/* Dark fade on the left edge only, so the photo stays untinted */}
          <div
            className="absolute inset-y-0 left-0 -z-10 hidden w-[42%] bg-gradient-to-r from-[#060c1a]/90 via-[#060c1a]/50 to-transparent md:block"
            aria-hidden
          />
          <div className="hero-seq relative max-md:rounded-2xl max-md:bg-[#060c1a]/65 max-md:p-4 md:max-w-[34%]">
            <p className="section-label">Our work</p>
            <h1 className="mt-7 font-display text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-paper sm:text-4xl md:text-5xl">
              Everything we have built and shipped
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              AI systems first, then client builds. Point at a tile for the
              detail, or tap it on a phone.
            </p>
          </div>
        </div>

        <div className="mt-14 md:mt-20">
          <WorkSwitch items={projects} demos={demos} />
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
