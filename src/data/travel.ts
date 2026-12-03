export interface TravelService {
  title: string;
  category: "Accommodations" | "Transport" | "Logistics" | "Experiences" | "Events";
  description: string;
}

export const TRAVEL_DMC_DATA = {
  brandName: "Euro Asia Travel & Events DMC",
  positioning: "Destination Management Company (DMC)",
  experienceYears: "14+",
  headline: "Personalized Travel Experiences Built on 14+ Years of Industry Trust",
  description:
    "Euro Asia Travel & Events DMC delivers comprehensive ground handling, bespoke leisure programs, high-touch corporate travel, and seamless M.I.C.E. solutions across world-renowned destinations.",
  pillars: [
    { title: "Excellence", description: "Rigorous operational standards for every itinerary." },
    { title: "Trust", description: "Dependable execution built over 14+ years of industry leadership." },
    { title: "Customer Focus", description: "Tailored journeys mapped directly to traveler aspirations." },
    { title: "Innovation", description: "Modern logistics coordination and agile booking workflows." },
    { title: "Responsiveness", description: "Rapid turnaround and 24/7 destination support networks." },
    { title: "Sustainable Growth", description: "Long-term relationships with regional vendors and communities." },
  ],
  services: [
    {
      title: "Hotels & Apartments",
      category: "Accommodations",
      description: "Direct allotments in premium 4-star, 5-star, and serviced apartment properties.",
    },
    {
      title: "Private Transfers & Disposal Vehicles",
      category: "Transport",
      description: "Executive sedans, luxury MPVs, and dedicated disposal fleets with licensed drivers.",
    },
    {
      title: "Attraction Tickets & Sightseeing",
      category: "Experiences",
      description: "Priority access to iconic landmarks, cultural monuments, and private entry experiences.",
    },
    {
      title: "Corporate Travel & Conferences",
      category: "Events",
      description: "End-to-end delegate logistics, venue booking, AV coordination, and VIP management.",
    },
    {
      title: "Coach Hire & Groups",
      category: "Transport",
      description: "Modern coaches for groups of any scale, adhering to stringent safety compliance.",
    },
    {
      title: "Multilingual Guides & Restaurants",
      category: "Experiences",
      description: "Expert licensed local guides and reservations at handpicked dining establishments.",
    },
    {
      title: "Train Tickets & Cross-Border Rail",
      category: "Transport",
      description: "European high-speed rail, regional passes, and seamless station assistance.",
    },
    {
      title: "Sports & Event Tickets",
      category: "Events",
      description: "Guaranteed category ticketing for premier international sporting and cultural events.",
    },
    {
      title: "Bespoke Services & VIP Itineraries",
      category: "Experiences",
      description: "White-glove concierge arrangements, private charters, and exclusive access.",
    },
  ] as TravelService[],
  keyHubs: ["Vietnam", "Bali", "Netherlands", "Hyderabad", "Japan", "South Korea"],
};
