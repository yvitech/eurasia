export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  mission: string;
  values: string[];
  contact: {
    email: string;
    phone: string;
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
    email: "info@euroasiagroup.com",
    phone: "+44 20 0000 0000",
    inquiryNotice: "Direct corporate inquiries and partnership correspondence.",
  },
};
