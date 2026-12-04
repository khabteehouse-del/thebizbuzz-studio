import type { Metadata } from "next";
import { demos } from "@/data/demos";
import { DemoTiles } from "@/components/sections/demo-tiles";
import { Button } from "@/components/shared/button";
import { PhotoBanner } from "@/components/shared/photo-banner";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Demo designs",
  description:
    "Concept websites BizBuzz built to show what your trade can look like online: restaurant, clinic, cleaning, car dealership and gym. Names and details are fictional.",
  alternates: { canonical: "/demos" },
};

export default function DemosPage() {
  return (
    <div className="blog-cyan relative min-h-dvh pb-24 pt-32 md:pb-32 md:pt-48">
      <BreadcrumbSchema items={[{ name: "Demo designs", path: "/demos" }]} />
      <div className="shell relative z-10">
        <PhotoBanner
          src="/images/banners/demos-banner.jpg"
          mobileSrc="/images/banners/demos-banner-mobile.jpg"
          alt="Two women and a man pointing at a wall of glowing website designs"
          label="Demo designs"
          title="Concept sites built for your trade"
          text="Names and details are fictional. Open one, scroll it on your phone, then tell us what you want ours to do for you."
        />

        <div className="mt-14 md:mt-20">
          <DemoTiles demos={demos} />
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
