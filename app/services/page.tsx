import type { Metadata } from "next";
import { Pillars } from "@/components/sections/pillars";
import { PhotoBanner } from "@/components/shared/photo-banner";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Four service pillars from BizBuzz: Brand & Creative, Digital Experiences, AI & Business Automation, and Search & Local Growth.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="blog-cyan relative pt-32 md:pt-48">
      <BreadcrumbSchema items={[{ name: "Services", path: "/services" }]} />
      <div className="shell relative z-10 pb-14 md:pb-20">
        <PhotoBanner
          src="/images/banners/services-banner-team.jpg"
          alt="Five colleagues in a glass meeting room as a woman in a red blazer presents to four men at the table"
          label="Services"
          title="Everything Your Business Needs to Build, Compete and Grow."
          text="From brand identity and digital experiences to intelligent AI systems and search growth, we bring strategy, creativity and technology together to move businesses forward."
        />
      </div>
      <Pillars />
    </div>
  );
}
