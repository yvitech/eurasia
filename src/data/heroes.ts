export interface HeroCta {
  label: string;
  href: string;
  variant?: "gold" | "primary" | "secondary" | "outline" | "ghost" | "glass";
  isScrollTarget?: boolean;
}

export interface HeroConfig {
  id: string;
  page: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: HeroCta;
  secondaryCta?: HeroCta;
  scrollTargetId?: string;
  theme?: "default" | "gold" | "teal" | "geographic";
}

export const HEROES_DATA: Record<string, HeroConfig> = {
  home: {
    id: "home",
    page: "/",
    image: "/images/heroes/home.jpg",
    alt: "Euro Asia Group International Business & Mobility Terminal",
    eyebrow: "EURO ASIA GROUP",
    title: "BRIDGING CONTINENTS & ENTERPRISES",
    description: "Connecting people, opportunities, and international experiences across borders.",
    primaryCta: {
      label: "Our Story",
      href: "/about/",
      variant: "gold",
    },
    scrollTargetId: "overview",
    theme: "default",
  },
  about: {
    id: "about",
    page: "/about/",
    image: "/images/heroes/about.jpg",
    alt: "About Euro Asia Group Corporate Leadership and Operations",
    eyebrow: "EURO ASIA GROUP",
    title: "ABOUT EURO ASIA",
    description: "Connecting people, opportunities, and international experiences across borders.",
    primaryCta: {
      label: "Our Story",
      href: "#our-story",
      variant: "gold",
      isScrollTarget: true,
    },
    scrollTargetId: "our-story",
    theme: "default",
  },
  verticals: {
    id: "verticals",
    page: "/business-verticals/",
    image: "/images/heroes/verticals.jpg",
    alt: "Euro Asia Group Business Verticals and Corporate Ecosystem",
    eyebrow: "THE GROUP ECOSYSTEM",
    title: "OUR BUSINESS VERTICALS",
    description: "Specialized excellence and operational synergy across Travel & Tourism, Education, and Healthcare.",
    primaryCta: {
      label: "Explore Travel",
      href: "/business-verticals/travel/",
      variant: "gold",
    },
    secondaryCta: {
      label: "Explore Education",
      href: "/business-verticals/education/",
      variant: "outline",
    },
    scrollTargetId: "verticals-content",
    theme: "teal",
  },
  travel: {
    id: "travel",
    page: "/business-verticals/travel/",
    image: "/images/heroes/travel.jpg",
    alt: "Euro Asia Travel and Tourism Destination Management",
    eyebrow: "CORE VERTICAL",
    title: "TRAVEL & TOURISM",
    description: "Personalized travel experiences and premier Destination Management Company services crafted with excellence.",
    primaryCta: {
      label: "Explore Our Services",
      href: "#services",
      variant: "gold",
      isScrollTarget: true,
    },
    secondaryCta: {
      label: "Enquire Now",
      href: "/enquire/",
      variant: "outline",
    },
    scrollTargetId: "travel-content",
    theme: "teal",
  },
  education: {
    id: "education",
    page: "/business-verticals/education/",
    image: "/images/heroes/education.jpg",
    alt: "Euro Asia Education Pathways and Academic Partnerships",
    eyebrow: "GROWTH VERTICAL",
    title: "EDUCATION",
    description: "Bridging international academic opportunities, student mobility, and institutional partnerships.",
    primaryCta: {
      label: "Explore Education",
      href: "#education-content",
      variant: "gold",
      isScrollTarget: true,
    },
    secondaryCta: {
      label: "Enquire Now",
      href: "/enquire/",
      variant: "outline",
    },
    scrollTargetId: "education-content",
    theme: "default",
  },
  healthcare: {
    id: "healthcare",
    page: "/business-verticals/healthcare/",
    image: "/images/heroes/healthcare.jpg",
    alt: "Euro Asia Healthcare and Wellness Services",
    eyebrow: "STRATEGIC VERTICAL",
    title: "HEALTHCARE",
    description: "Connecting patients and partners to world-class medical, wellness, and therapeutic ecosystems.",
    primaryCta: {
      label: "Explore Healthcare",
      href: "#healthcare-content",
      variant: "gold",
      isScrollTarget: true,
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/contact/",
      variant: "outline",
    },
    scrollTargetId: "healthcare-content",
    theme: "teal",
  },
  charterFlights: {
    id: "charter-flights",
    page: "/business-verticals/charter-flights/",
    image: "/images/heroes/charter-flights.jpg",
    alt: "Euro Asia Group Charter Flights Premium Private Aviation",
    eyebrow: "EURO ASIA GROUP • CHARTER FLIGHTS",
    title: "Charter Flights",
    description: "Private and group aviation solutions designed around your journey.",
    primaryCta: {
      label: "Plan Your Journey",
      href: "#charter-content",
      variant: "gold",
      isScrollTarget: true,
    },
    secondaryCta: {
      label: "Enquire Now",
      href: "/enquire/",
      variant: "outline",
    },
    scrollTargetId: "charter-content",
    theme: "gold",
  },
  globalPresence: {
    id: "globalPresence",
    page: "/global-presence/",
    image: "/images/heroes/global-presence.jpg",
    alt: "Euro Asia Group International Hub Network",
    eyebrow: "INTERNATIONAL NETWORK",
    title: "GLOBAL PRESENCE",
    description: "Operating strategic regional gateways bridging European markets with high-growth Asian hubs.",
    primaryCta: {
      label: "Explore Our Presence",
      href: "#presence-content",
      variant: "gold",
      isScrollTarget: true,
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/contact/",
      variant: "outline",
    },
    scrollTargetId: "presence-content",
    theme: "geographic",
  },
  partners: {
    id: "partners",
    page: "/partners/",
    image: "/images/heroes/partners.jpg",
    alt: "Euro Asia Group Strategic Institutional Collaboration",
    eyebrow: "STRATEGIC ALLIANCES",
    title: "PARTNER WITH EURO ASIA",
    description: "Collaborative frameworks fostering trust, compliance, and mutual growth across international sectors.",
    primaryCta: {
      label: "Become a Partner",
      href: "/contact/",
      variant: "gold",
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/contact/",
      variant: "outline",
    },
    scrollTargetId: "partners-content",
    theme: "gold",
  },
  whyEuroAsia: {
    id: "whyEuroAsia",
    page: "/why-euro-asia/",
    image: "/images/heroes/why-euro-asia.jpg",
    alt: "Why Choose Euro Asia Group Enterprise Standards",
    eyebrow: "OUR PHILOSOPHY",
    title: "WHY EURO ASIA",
    description: "Institutional reliability, dual-continental fluency, and an uncompromising standard of governance.",
    primaryCta: {
      label: "Discover Our Approach",
      href: "#why-content",
      variant: "gold",
      isScrollTarget: true,
    },
    secondaryCta: {
      label: "Work With Us",
      href: "/contact/",
      variant: "outline",
    },
    scrollTargetId: "why-content",
    theme: "default",
  },
  contact: {
    id: "contact",
    page: "/contact/",
    image: "/images/heroes/contact.jpg",
    alt: "Connect with Euro Asia Group Corporate Desks",
    eyebrow: "GET IN TOUCH",
    title: "LET'S CONNECT",
    description: "Direct corporate inquiries, institutional collaboration briefs, and executive engagement.",
    primaryCta: {
      label: "Start a Conversation",
      href: "#contact-content",
      variant: "gold",
      isScrollTarget: true,
    },
    secondaryCta: {
      label: "Corporate Enquiry",
      href: "/enquire/",
      variant: "outline",
    },
    scrollTargetId: "contact-content",
    theme: "default",
  },
  enquire: {
    id: "enquire",
    page: "/enquire/",
    image: "/images/heroes/enquire.jpg",
    alt: "Euro Asia Group Corporate Engagement and Enquiry",
    eyebrow: "CORPORATE ENGAGEMENT",
    title: "START A CONVERSATION",
    description: "Submit a structured brief for enterprise partnerships, travel DMC requirements, or institutional collaborations.",
    primaryCta: {
      label: "Begin Your Enquiry",
      href: "#enquiry-content",
      variant: "gold",
      isScrollTarget: true,
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/contact/",
      variant: "outline",
    },
    scrollTargetId: "enquiry-content",
    theme: "gold",
  },
};
