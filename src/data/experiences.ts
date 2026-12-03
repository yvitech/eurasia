export interface TravelMoment {
  id: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  alt: string;
  href: string;
}

export const TRAVEL_MOMENTS: TravelMoment[] = [
  {
    id: "gili-beach",
    title: "Island & Beach Escapes",
    location: "Gili Trawangan, Indonesia",
    caption: "Turquoise swims, snorkeling, and sun-soaked coastal days.",
    image: "/images/experiences/gili-beach-fun.jpg",
    alt: "Travelers enjoying white sand beaches and clear turquoise water at Gili Trawangan",
    href: "/packages/bali-gili-christmas/",
  },
  {
    id: "hoi-an-lanterns",
    title: "Evening Lantern Cruises",
    location: "Hoi An, Vietnam",
    caption: "Floating river lanterns and glowing heritage streets after dusk.",
    image: "/images/experiences/hoi-an-lanterns.jpg",
    alt: "Colorful lantern boats glowing along the Thu Bon River at night in Hoi An, Vietnam",
    href: "/packages/vietnam-super-deal/",
  },
  {
    id: "amsterdam-canals",
    title: "Sunny Canal Cruises & Cafes",
    location: "Amsterdam, Netherlands",
    caption: "Open-air boat rides and lively waterside terraces across Europe.",
    image: "/images/experiences/amsterdam-canal-boats.jpg",
    alt: "Travelers boating along a sunny canal beside waterside cafes in Amsterdam",
    href: "/global-presence/",
  },
  {
    id: "osaka-dotonbori",
    title: "Street Food & Nightlife",
    location: "Dotonbori, Osaka",
    caption: "Vibrant neon canals, local dining, and evening river strolls.",
    image: "/images/experiences/dotonbori-osaka.jpg",
    alt: "Illuminated neon signs and riverwalk in Dotonbori, Osaka, Japan",
    href: "/packages/japan-fixed-departure/",
  },
  {
    id: "dubai-safari",
    title: "Desert Dune Adventures",
    location: "Dubai, UAE",
    caption: "4x4 sunset safaris and evening desert camp hospitality.",
    image: "/images/experiences/dubai-desert-safari.jpg",
    alt: "4x4 vehicle driving across golden sand dunes during a Dubai desert safari",
    href: "/packages/dubai/",
  },
  {
    id: "seoul-palace",
    title: "Spring Blossom Walks",
    location: "Seoul, South Korea",
    caption: "Historic palace courtyards framed by spring blossoms.",
    image: "/images/packages/south-korea-seoul.webp",
    alt: "Visitors walking through Gyeongbokgung Palace amid spring blossoms in Seoul",
    href: "/packages/south-korea/",
  },
];
