export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  mission: string;
  values: string[];
  contact: {
    email: string;
    phone: string;
    address: string;
    inquiryNotice: string;
  };
}

export const COMPANY_DATA: CompanyInfo = {
  name: "Euro Asia Group",
  legalName: "Euro Asia Group",
  tagline: "Global Connections. Endless Possibilities.",
  mission:
    "Connecting people, opportunities, and international experiences through excellence across global business verticals.",
  values: [
    "Excellence",
    "Trust",
    "Customer Focus",
    "Innovation",
    "Responsiveness",
    "Sustainable Growth",
  ],
  contact: {
    email: "venkat@euroasiatravelandevents.com",
    phone: "+91 85000 65069",
    address: "HNo. 9-6/3, 596/77, Road #1, Banjara Hills, Hyderabad – 500034",
    inquiryNotice: "Direct corporate inquiries and partnership correspondence.",
  },
};
