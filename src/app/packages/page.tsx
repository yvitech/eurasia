import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/animation/PageTransition";
import { PackagesHero } from "@/components/packages/PackagesHero";
import { PackagesCatalogSection } from "@/components/packages/PackagesCatalogSection";

export const metadata: Metadata = constructMetadata({
  title: "Travel Packages | Euro Asia Travel & Events DMC",
  description:
    "Explore curated international holidays, fixed departures, and private-group journeys across Japan, South Korea, Bali, Dubai, and Vietnam with Euro Asia Travel & Events DMC.",
  path: "/packages/",
});

export default function PackagesPage() {
  return (
    <PageTransition>
      <PackagesHero />
      <PackagesCatalogSection />
    </PageTransition>
  );
}
