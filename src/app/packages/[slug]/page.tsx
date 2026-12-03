import { Metadata } from "next";
import { notFound } from "next/navigation";
import { constructMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/animation/PageTransition";
import { PackageDetailClient } from "@/components/packages/PackageDetailClient";
import { PUBLISHED_PACKAGES, getPackageBySlug } from "@/data/packages";

interface PackageDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PUBLISHED_PACKAGES.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({
  params,
}: PackageDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    return constructMetadata({
      title: "Travel Package Not Found",
      path: `/packages/${slug}/`,
      noIndex: true,
    });
  }

  return constructMetadata({
    title: `${pkg.title} (${pkg.duration})`,
    description: `${pkg.subtitle}. ${pkg.overview}`,
    path: `/packages/${pkg.slug}/`,
  });
}

export default async function PackageDetailPage({ params }: PackageDetailPageProps) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  return (
    <PageTransition>
      <PackageDetailClient pkg={pkg} />
    </PageTransition>
  );
}
