export interface PartnerCategory {
  title: string;
  description: string;
  scope: string;
}

export const PARTNER_ECOSYSTEM = {
  title: "Strategic Partnerships",
  subtitle: "Collaborating with industry leaders across travel, hospitality, education, and healthcare.",
  overview:
    "Euro Asia Group works through an alliance of certified hospitality operators, ground transport providers, academic institutions, and specialized health networks across Europe and Asia.",
  categories: [
    {
      title: "Hospitality & Accommodation Alliances",
      description: "Direct tie-ups with hotel chains, luxury boutique villas, and corporate apartments.",
      scope: "Direct DMC Allotments & Priority Rates",
    },
    {
      title: "Fleet & Transport Networks",
      description: "Vetted coach companies, licensed private disposal operators, and luxury transfer services.",
      scope: "Safety Audited & Insured Fleets",
    },
    {
      title: "Academic & Institutional Collaborators",
      description: "Foundational connections supporting student mobility and educational exchanges.",
      scope: "Institutional Frameworks",
    },
    {
      title: "Healthcare Service Networks",
      description: "Collaboration frameworks designed for international medical facilitation and wellness.",
      scope: "Facilitation Pathways",
    },
  ] as PartnerCategory[],
};
