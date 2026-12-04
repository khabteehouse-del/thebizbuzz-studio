import type { Metadata } from "next";
import { Approach } from "@/components/sections/approach";
import { PhotoBanner } from "@/components/shared/photo-banner";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

export const metadata: Metadata = {
  title: "How we work",
  description:
    "The process BizBuzz follows on every engagement, in order, because it is the sequence that stops projects going wrong.",
  alternates: { canonical: "/approach" },
};

export default function ApproachPage() {
  return (
    <div className="blog-cyan relative pt-32 md:pt-48">
      <BreadcrumbSchema items={[{ name: "How we work", path: "/approach" }]} />
      <div className="shell relative z-10 pb-14 md:pb-20">
        <PhotoBanner
          src="/images/banners/approach-banner.jpg"
          mobileSrc="/images/banners/approach-banner-mobile.jpg"
          alt="Three colleagues planning around a glowing model of a city"
          label="How we work"
          title="A process built to avoid surprises"
          text="The same steps on every engagement, in the same order."
        />
      </div>
      <Approach />
    </div>
  );
}
