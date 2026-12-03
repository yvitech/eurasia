export interface VerticalSummary {
  id: string;
  title: string;
  slug: string;
  href: string;
  subtitle: string;
  tagline: string;
  accentColor: string;
  accentGlow: string;
  iconName: "Compass" | "GraduationCap" | "HeartPulse" | "Plane";
  verifiedStatus: "active" | "foundation_preview";
  highlightSummary: string;
  capabilities: string[];
}

export const BUSINESS_VERTICALS: VerticalSummary[] = [
  {
    id: "travel",
    title: "Travel & Tourism",
    slug: "travel",
    href: "/business-verticals/travel/",
    subtitle: "Destination Management Company (DMC)",
    tagline: "Personalized travel experiences crafted with 14+ years of industry excellence.",
    accentColor: "var(--brand-teal)",
    accentGlow: "rgba(7, 135, 154, 0.25)",
    iconName: "Compass",
    verifiedStatus: "active",
    highlightSummary:
      "Euro Asia Travel & Events DMC specializes in leisure, corporate travel, MICE, bespoke itineraries, and full ground operations across global destinations.",
    capabilities: [
      "Corporate Travel & M.I.C.E.",
      "Hotels, Apartments & Accommodations",
      "Private Transfers & Disposal Vehicles",
      "Attraction Tickets & Sightseeing",
      "Conferences & Coach Hire",
      "Professional Guides & Curated Dining",
    ],
  },
  {
    id: "education",
    title: "Education",
    slug: "education",
    href: "/business-verticals/education/",
    subtitle: "Global Learning & Academic Pathways",
    tagline: "Bridging international educational opportunities and institutional partnerships.",
    accentColor: "var(--brand-gold)",
    accentGlow: "rgba(245, 166, 35, 0.25)",
    iconName: "GraduationCap",
    verifiedStatus: "foundation_preview",
    highlightSummary:
      "A forward-looking vertical designed to foster educational mobility, cross-border academic programs, and executive development initiatives.",
    capabilities: [
      "International Academic Linkages",
      "Cross-Border Learning Initiatives",
      "Educational Mobility Frameworks",
      "Institutional Exchange Support",
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare",
    slug: "healthcare",
    href: "/business-verticals/healthcare/",
    subtitle: "Health Networks & Medical Facilitation",
    tagline: "Connecting patients and partners to world-class medical and wellness ecosystems.",
    accentColor: "var(--brand-teal-light)",
    accentGlow: "rgba(12, 165, 189, 0.25)",
    iconName: "HeartPulse",
    verifiedStatus: "foundation_preview",
    highlightSummary:
      "Dedicated to developing trusted pathways for international healthcare facilitation, wellness journeys, and healthcare ecosystem collaboration.",
    capabilities: [
      "Cross-Border Care Facilitation",
      "Wellness & Medical Travel Support",
      "Specialized Patient Coordination",
      "Healthcare Network Collaboration",
    ],
  },
  {
    id: "charter-flights",
    title: "Charter Flights",
    slug: "charter-flights",
    href: "/business-verticals/charter-flights/",
    subtitle: "PREMIUM AVIATION",
    tagline: "Private and group charter solutions designed around your schedule, destination, and travel requirements.",
    accentColor: "var(--brand-gold)",
    accentGlow: "rgba(245, 166, 35, 0.25)",
    iconName: "Plane",
    verifiedStatus: "foundation_preview",
    highlightSummary:
      "Private and group charter solutions designed around your schedule, destination, and travel requirements.",
    capabilities: [
      "Private Jet & Executive Charter",
      "Group & Commercial Aviation",
      "Corporate Travel Solutions",
      "Specialist & Event Charters",
    ],
  },
];
