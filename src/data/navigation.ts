import { PUBLISHED_PACKAGES } from "./packages";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  children?: NavItem[];
}

export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: "About Us",
    href: "/about/",
    description: "Our corporate heritage, group vision, and leadership foundation.",
  },
  {
    label: "Business Verticals",
    href: "/business-verticals/",
    description: "Explore the core business divisions of Euro Asia Group.",
    children: [
      {
        label: "Travel & Tourism",
        href: "/business-verticals/travel/",
        description: "Destination Management Company delivering personalized journeys, MICE, and bespoke travel.",
        badge: "14+ Years",
      },
      {
        label: "Education",
        href: "/business-verticals/education/",
        description: "Global academic linkages and international educational initiatives.",
        badge: "Phase Preview",
      },
      {
        label: "Healthcare",
        href: "/business-verticals/healthcare/",
        description: "Connecting healthcare access, medical travel facilitation, and wellness ecosystems.",
        badge: "Phase Preview",
      },
      {
        label: "Charter Flights",
        href: "/business-verticals/charter-flights/",
        description: "Private and group aviation solutions designed around your journey.",
        badge: "New Vertical",
      },
    ],
  },
  {
    label: "Travel Packages",
    href: "/packages/",
    description: "Curated international holidays and fixed-departure journeys.",
    children: [
      {
        label: "All Packages",
        href: "/packages/",
        description: "Explore all curated international holiday itineraries.",
        badge: "Overview",
      },
      ...PUBLISHED_PACKAGES.map((pkg) => ({
        label: pkg.title,
        href: `/packages/${pkg.slug}/`,
        description: `${pkg.duration} • ${pkg.destination}`,
      })),
    ],
  },
  {
    label: "Global Presence",
    href: "/global-presence/",
    description: "International network across key Asian and European hubs.",
  },
  {
    label: "Partners",
    href: "/partners/",
    description: "Collaborative ecosystems driving global expansion.",
  },
  {
    label: "Why Euro Asia",
    href: "/why-euro-asia/",
    description: "Institutional trust, responsiveness, and sustained excellence.",
  },
  {
    label: "Contact",
    href: "/contact/",
    description: "Get in touch with Euro Asia Group corporate offices.",
  },
];

export const PRIMARY_CTA: NavItem = {
  label: "Enquire Now",
  href: "/enquire/",
};

export const FOOTER_LINKS = {
  verticals: [
    { label: "Travel & Tourism", href: "/business-verticals/travel/" },
    { label: "Travel Packages", href: "/packages/" },
    { label: "Education", href: "/business-verticals/education/" },
    { label: "Healthcare", href: "/business-verticals/healthcare/" },
    { label: "Charter Flights", href: "/business-verticals/charter-flights/" },
  ],
  company: [
    { label: "About Us", href: "/about/" },
    { label: "Global Presence", href: "/global-presence/" },
    { label: "Partners", href: "/partners/" },
    { label: "Why Euro Asia", href: "/why-euro-asia/" },
    { label: "Contact", href: "/contact/" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/contact/" },
    { label: "Terms of Service", href: "/contact/" },
    { label: "Governance & Ethics", href: "/about/" },
  ],
};
