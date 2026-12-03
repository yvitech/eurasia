/**
 * PLUG-AND-PLAY PACKAGE CATALOG
 * Single source of truth for:
 * - /packages/ grid, filters, and destination availability
 * - /packages/[slug]/ static detail pages
 * - Desktop & Mobile "Travel Packages" navigation dropdowns
 * - Enquiry form package selector
 *
 * To add/update/remove a package:
 * 1. Edit or add an entry in `TRAVEL_PACKAGES` below.
 * 2. Set `published: true` to show it live (or `published: false` to hide/unpublish).
 * 3. Place any new destination photo in `public/images/packages/` and reference it.
 * 4. Run `npm run build` and push to deploy.
 */
export type PackageStatus =
  | "Active"
  | "Upcoming"
  | "Draft"
  | "Expired"
  | "Requires Confirmation";

export type PackageCategory =
  | "Fixed Departures"
  | "Group Tours"
  | "Private Tours"
  | "International Holidays";

export type PackageDestinationRegion =
  | "Japan"
  | "South Korea"
  | "Dubai"
  | "Vietnam"
  | "Bali"
  | "Bulgaria"
  | "Romania";

export interface PricingTier {
  label: string;
  price: string;
}

export interface PackageHotel {
  city: string;
  name: string;
  category?: string;
  nights?: string;
  mealPlan?: string;
}

export interface ItineraryDay {
  day: string;
  title: string;
  activities: string[];
}

export interface TravelPackage {
  slug: string;
  title: string;
  subtitle: string;
  country: string;
  destination: string;
  region: PackageDestinationRegion;
  categories: PackageCategory[];
  duration: string;
  stayBreakdown?: string[];
  departureCities?: string[];
  minGroupSize?: string;
  startingPrice: string;
  priceNote: string;
  pricingTiers?: PricingTier[];
  optionalAddons?: string[];
  status: PackageStatus;
  published: boolean;
  featured: boolean;
  heroImage: string;
  cardImage: string;
  gallery?: string[];
  imageAlt: string;
  overview: string;
  highlights?: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions?: string[];
  hotels?: PackageHotel[];
  accommodationNote?: string;
  transportation: string;
  importantInfo: string[];
  terms: string[];
}

export interface DestinationTile {
  id: string;
  name: PackageDestinationRegion;
  countryLabel: string;
  tagline: string;
  image: string;
  alt: string;
  filterKey: string;
  hasPublishedPackages: boolean;
}

export const PACKAGE_CATEGORIES: ("All Packages" | PackageCategory)[] = [
  "All Packages",
  "Fixed Departures",
  "Group Tours",
  "Private Tours",
  "International Holidays",
];

export const DESTINATION_TILES: DestinationTile[] = [
  {
    id: "japan",
    name: "Japan",
    countryLabel: "East Asia",
    tagline: "Tokyo, Mt. Fuji, Kyoto & Osaka",
    image: "/images/packages/japan-cherry-blossom.jpg",
    alt: "Chureito Pagoda, cherry blossoms, and Mount Fuji in Japan",
    filterKey: "Japan",
    hasPublishedPackages: true,
  },
  {
    id: "south-korea",
    name: "South Korea",
    countryLabel: "East Asia",
    tagline: "Seoul, Busan & Jeju Island",
    image: "/images/packages/south-korea-seoul.webp",
    alt: "Visitors walking through Gyeongbokgung Palace amid spring blossoms in Seoul, South Korea",
    filterKey: "South Korea",
    hasPublishedPackages: true,
  },
  {
    id: "dubai",
    name: "Dubai",
    countryLabel: "United Arab Emirates",
    tagline: "Dubai Skyline, Desert & Abu Dhabi",
    image: "/images/packages/dubai-skyline.jpg",
    alt: "Burj Khalifa and Dubai skyline at dusk, United Arab Emirates",
    filterKey: "Dubai",
    hasPublishedPackages: true,
  },
  {
    id: "vietnam",
    name: "Vietnam",
    countryLabel: "Southeast Asia",
    tagline: "Hanoi, Ha Long Bay, Da Nang & Ho Chi Minh City",
    image: "/images/locations/marina-lobato-kG7pOXbBfNs-unsplash.jpg",
    alt: "Ha Long Bay limestone karsts and emerald water, Vietnam",
    filterKey: "Vietnam",
    hasPublishedPackages: true,
  },
  {
    id: "bali",
    name: "Bali",
    countryLabel: "Indonesia",
    tagline: "Ubud, Bali & Gili Trawangan",
    image: "/images/locations/sebastian-pena-lambarri-U_i6h9Y50wQ-unsplash.jpg",
    alt: "Pura Ulun Danu Bratan temple on Lake Beratan, Bali",
    filterKey: "Bali",
    hasPublishedPackages: true,
  },
  {
    id: "bulgaria-romania",
    name: "Romania",
    countryLabel: "Bulgaria & Romania",
    tagline: "Sofia, Transylvania & Bran Castle",
    image: "/images/packages/bulgaria-romania-bran.jpg",
    alt: "Bran Castle surrounded by forested hills, Romania",
    filterKey: "Romania",
    hasPublishedPackages: false,
  },
];

export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    slug: "japan-fixed-departure",
    title: "Japan Fixed Departure 2027",
    subtitle: "Osaka, Hiroshima & Tokyo with Shinkansen & Indian Dining",
    country: "Japan",
    destination: "Osaka • Hiroshima • Tokyo",
    region: "Japan",
    categories: ["Fixed Departures", "Group Tours", "International Holidays"],
    duration: "7 Nights / 8 Days",
    stayBreakdown: ["02 Nights Osaka", "01 Night Hiroshima", "04 Nights Tokyo"],
    departureCities: ["Bengaluru", "Hyderabad", "Chennai"],
    startingPrice: "INR 2,92,584",
    priceNote: "Per person on triple sharing (historical advertised rate; subject to final confirmation)",
    pricingTiers: [
      { label: "Triple Sharing", price: "INR 2,92,584" },
      { label: "Double Sharing", price: "INR 2,96,526" },
      { label: "Single Sharing", price: "INR 3,34,632" },
      { label: "Child with Bed", price: "INR 2,59,752" },
      { label: "Child without Bed", price: "INR 1,91,694" },
    ],
    status: "Upcoming",
    published: true,
    featured: true,
    heroImage: "/images/packages/japan-tokyo-fuji.jpg",
    cardImage: "/images/packages/japan-tokyo-fuji.jpg",
    gallery: [
      "/images/packages/japan-tokyo-fuji.jpg",
      "/images/experiences/dotonbori-osaka.jpg",
      "/images/experiences/shibuya-tokyo.jpg",
    ],
    imageAlt: "Tokyo skyscraper skyline with Mount Fuji in the background, Japan",
    overview:
      "A curated 7-night / 8-day spring fixed departure across Osaka, Hiroshima, and Tokyo with departures from Bengaluru, Hyderabad, and Chennai. Features 4-star hotel stays, Shinkansen bullet train sectors, Indian restaurant meals throughout, an Indian tour manager, and iconic sightseeing including Hakone and Tokyo Disneyland.",
    highlights: [
      "Return international airfare ex Bengaluru, Hyderabad, or Chennai",
      "Osaka to Hiroshima 1st Class Bullet Train & Hiroshima to Tokyo 2nd Class Bullet Train",
      "All-day Indian restaurant meals (Breakfast, Lunch, Dinner) plus 01 Gala Dinner",
      "Osaka Castle, Umeda Sky Building, Kinkakuji Temple & Todai-ji Temple",
      "Hiroshima Peace Memorial, Hiroshima Ferry, Hakone Ropeway, Lake Ashi Cruise & Disneyland",
    ],
    itinerary: [],
    inclusions: [
      "Return International Flight",
      "4 Star Hotel Accommodation",
      "All Days Breakfast at Indian Restaurant",
      "All Days Lunch at Indian Restaurant",
      "All Days Dinner at Indian Restaurant",
      "01 Gala Dinner",
      "Osaka Castle",
      "Umeda Sky Building",
      "Hiroshima Peace Memorial Ticket",
      "Hiroshima Ferry",
      "Kinkakuji Temple",
      "Todai Ji Temple",
      "Hakone Rope Ways and Lake Ashi Cruise",
      "Disneyland Ticket",
      "Osaka to Hiroshima 1st Class Bullet Train",
      "Hiroshima to Tokyo 2nd Class Bullet Train",
      "Premium Coach / Fleet",
      "Indian Tour Manager",
    ],
    hotels: [
      {
        city: "Tokyo",
        name: "ANA Crowne Plaza Narita / Similar",
        category: "4 Star",
        nights: "04 Nights",
      },
      {
        city: "Hiroshima",
        name: "ANA Crowne Plaza / Similar",
        category: "4 Star",
        nights: "01 Night",
      },
      {
        city: "Osaka",
        name: "Holiday Inn Suites Shin Osaka / Similar",
        category: "4 Star",
        nights: "02 Nights",
      },
    ],
    transportation:
      "Return international flight, Osaka to Hiroshima 1st Class Shinkansen Bullet Train, Hiroshima to Tokyo 2nd Class Shinkansen Bullet Train, Hiroshima Ferry, and Premium Coach / Fleet.",
    importantInfo: [
      "Departure cities: Bengaluru, Hyderabad, and Chennai.",
      "Detailed day-wise schedule is shared upon enquiry—contact us for details.",
      "Displayed rates are historical advertised fixed-departure rates and require confirmation prior to booking.",
    ],
    terms: [
      "Rooming and sharing categories are subject to availability at confirmation.",
      "Hotel properties listed are ANA Crowne Plaza / Holiday Inn Suites Shin Osaka or similar 4-star equivalents.",
      "Contact Euro Asia Travel & Events DMC for current fare verification, visa requirements, and payment schedule.",
    ],
  },
  {
    slug: "japan-cherry-blossom",
    title: "Japan Cherry Blossom Tour 2027",
    subtitle: "Sakura Season Private Group Journey Across Five Iconic Regions",
    country: "Japan",
    destination: "Tokyo • Mt. Fuji & Hakone • Kyoto • Osaka • Nara & Uji",
    region: "Japan",
    categories: ["Group Tours", "Private Tours", "International Holidays"],
    duration: "10 Days / 9 Nights",
    minGroupSize: "10 Persons",
    startingPrice: "USD 2,075",
    priceNote: "Special group rate per person (minimum 10 persons; historical advertised rate)",
    pricingTiers: [
      { label: "Special Group Rate (Min. 10 Persons)", price: "USD 2,075 per person" },
    ],
    status: "Upcoming",
    published: true,
    featured: true,
    heroImage: "/images/packages/japan-cherry-blossom.jpg",
    cardImage: "/images/packages/japan-cherry-blossom.jpg",
    gallery: [
      "/images/packages/japan-cherry-blossom.jpg",
      "/images/experiences/dotonbori-osaka.jpg",
      "/images/experiences/shibuya-tokyo.jpg",
    ],
    imageAlt: "Chureito Pagoda surrounded by cherry blossoms with Mount Fuji behind, Japan",
    overview:
      "Designed for cherry blossom season, this 10-day private group journey spans Tokyo, Mount Fuji & Hakone, Kyoto, Osaka, and Nara & Uji with private transport, Shinkansen travel, luggage transfer, and an English-speaking guide throughout.",
    highlights: [
      "Peak sakura viewing at Ueno Park, Meguro River, Kawaguchiko, Philosopher's Path & Kema Sakuranomiya",
      "Tokyo to Kyoto Shinkansen bullet train with dedicated luggage transfer (1 large bag per person)",
      "Cultural immersion including Fushimi Inari, Kiyomizu-dera, Nijo Castle Illumination & Uji Tea Ceremony",
      "English-speaking guide and private transportation as per itinerary",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Tokyo",
        activities: [
          "Arrival at Narita Airport",
          "Meet & greet and transfer to hotel",
          "Hotel check-in and free time to relax",
        ],
      },
      {
        day: "Day 2",
        title: "Tokyo Cherry Blossom Tour",
        activities: [
          "Asakusa Senso-ji Shrine and Nakamise Shopping Street",
          "Ueno Cherry Blossom Festival and Meguro River Cruise",
          "Shibuya Crossing, Meiji Shrine & more",
        ],
      },
      {
        day: "Day 3",
        title: "Mt. Fuji & Hakone Tour",
        activities: [
          "Fuji Kawaguchiko Cherry Blossom Festival",
          "Oishi Park and Mt. Fuji Panoramic Ropeway",
          "Hakone Pirate Cruise & more",
        ],
      },
      {
        day: "Day 4",
        title: "Free Day / Leisure – Tokyo",
        activities: [
          "Explore Tokyo at your own pace",
          "Shopping, local neighborhoods, cafes, or optional activities",
        ],
      },
      {
        day: "Day 5",
        title: "Tokyo → Kyoto by Shinkansen",
        activities: [
          "Transfer to Tokyo Station",
          "Shinkansen bullet train to Kyoto",
          "Transfer to hotel and check-in",
        ],
      },
      {
        day: "Day 6",
        title: "Kyoto Cherry Blossom Tour",
        activities: [
          "Fushimi Inari Taisha Shrine",
          "Maruyama Park / Gion",
          "Kiyomizu-dera and Nijo Castle Illumination",
          "Philosopher's Path and Arashiyama Bamboo Forest",
        ],
      },
      {
        day: "Day 7",
        title: "Kyoto → Osaka Tour",
        activities: [
          "Katsuo-ji Temple",
          "Osaka Castle Park and Kema Sakuranomiya",
          "Namba Yasaka Shrine and Dotonbori River Cruise & more",
        ],
      },
      {
        day: "Day 8",
        title: "Nara & Uji Tour",
        activities: [
          "Nara Deer Park and Todai-ji Temple",
          "Byodo-in Temple",
          "Traditional Uji Tea Ceremony & more",
        ],
      },
      {
        day: "Day 9",
        title: "Free Day / Leisure – Osaka",
        activities: [
          "Explore Dotonbori, Shinsaibashi, Kuromon Market, Umeda, and Osaka's shopping districts",
        ],
      },
      {
        day: "Day 10",
        title: "Departure – Osaka",
        activities: [
          "Transfer to Kansai Airport",
          "Departure with beautiful memories",
        ],
      },
    ],
    inclusions: [
      "3+ Hotel Accommodation with Breakfast",
      "Private Transportation as per Itinerary",
      "English-Speaking Guide Throughout",
      "Sightseeing & Entrance Tickets as per Itinerary",
      "Shinkansen Tickets",
      "Luggage Transfer (1 Large Bag per Person)",
      "Select Meals as Mentioned in Itinerary",
    ],
    accommodationNote:
      "Comfortable 3+ hotel accommodations with daily breakfast. Contact us for confirmed property names.",
    transportation:
      "Private transportation as per itinerary, Shinkansen bullet train between Tokyo and Kyoto, airport transfers (Narita arrival / Kansai departure), and 1 large bag per person luggage transfer.",
    importantInfo: [
      "Based on a minimum group size of 10 persons.",
      "Cherry blossom bloom timing varies naturally by season and weather.",
      "Displayed special group rate is a historical advertised rate and subject to confirmation.",
    ],
    terms: [
      "Minimum 10 persons required for the quoted group rate.",
      "Airfare, visa, and exclusions not listed under inclusions—contact us for details.",
    ],
  },
  {
    slug: "bali-gili-christmas",
    title: "Bali with Gili — Festive Escape",
    subtitle: "6 Nights / 7 Days Luxury Christmas & New Year Island Itinerary",
    country: "Indonesia",
    destination: "Bali • Gili Trawangan • Ubud",
    region: "Bali",
    categories: ["Fixed Departures", "Private Tours", "International Holidays"],
    duration: "6 Nights / 7 Days",
    stayBreakdown: [
      "1N Mara Jungle Resort",
      "1N Anathera Resort",
      "2N Ombak Gili",
      "2N Bintang Bali",
    ],
    minGroupSize: "Minimum 2 Pax",
    startingPrice: "INR 1,15,000",
    priceNote: "+ Taxes per person (historical advertised rate; confirm festive availability)",
    pricingTiers: [
      { label: "Package Price (Double / Twin Sharing)", price: "INR 1,15,000 + Taxes per person" },
    ],
    status: "Upcoming",
    published: true,
    featured: true,
    heroImage: "/images/experiences/gili-beach-fun.jpg",
    cardImage: "/images/experiences/gili-beach-fun.jpg",
    gallery: [
      "/images/experiences/gili-beach-fun.jpg",
      "/images/locations/sebastian-pena-lambarri-U_i6h9Y50wQ-unsplash.jpg",
      "/images/locations/alec-favale-Bi_5VsaOLnI-unsplash.jpg",
    ],
    imageAlt: "Travelers enjoying crystal-clear beach waters in Gili Trawangan, Indonesia",
    overview:
      "A 6-night / 7-day year-end island journey combining Bali's jungle sanctuary and beachfront resorts with two nights on Gili Trawangan, fast-boat transfers, private tours, and Ubud sightseeing.",
    highlights: [
      "1N Mara Jungle Resort, 1N Anathera Resort, 2N Ombak Gili & 2N Bintang Bali",
      "Bali Safari pass (with Mari River) and Outback ATV Tandem experience",
      "Ekajaya fast boat to Gili Trawangan and traditional Cidomo ride",
      "Tegenungan Waterfall, My Swing & Ubud Palace on private tour basis",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Bali Arrival",
        activities: [
          "Bali arrival and hotel check-in",
          "Rest of evening at leisure at the hotel",
        ],
      },
      {
        day: "Day 2",
        title: "Bali Safari",
        activities: [
          "Inter-hotel transfer",
          "Bali Safari pass (included with Mari River)",
        ],
      },
      {
        day: "Day 3",
        title: "Padang Bai to Gili Trawangan",
        activities: [
          "Ekajaya fast boat from Padang Bai to Gili Trawangan",
          "Cidomo cart ride transfer in Gili",
        ],
      },
      {
        day: "Day 4",
        title: "Gili Island Leisure",
        activities: ["Full day at leisure on Gili Trawangan (no scheduled services)"],
      },
      {
        day: "Day 5",
        title: "Gili to Bali & Outback ATV",
        activities: [
          "Cidomo cart transfer from hotel to Gili Harbour",
          "Ekajaya fast boat from Gili Trawangan to Padang Bai",
          "Outback ATV Tandem experience and inter-hotel transfer",
        ],
      },
      {
        day: "Day 6",
        title: "Ubud Waterfalls & Heritage",
        activities: [
          "Tegenungan Waterfall",
          "My Swing experience",
          "Ubud Palace visit",
        ],
      },
      {
        day: "Day 7",
        title: "Departure",
        activities: ["Check-out and departure transfer"],
      },
    ],
    inclusions: [
      "01 Night stay in Jungle Resort (Mara Jungle Resort)",
      "02 Nights stay in Gili Island (Ombak Gili)",
      "03 Nights stay in Bali Hotels on double / twin sharing (Anathera Resort & Bintang Bali)",
      "06 Breakfasts",
      "Ekajaya fast boat to and from Gili Trawangan",
      "Cidomo ride in Gili",
      "All tours on private basis",
    ],
    exclusions: [
      "GST & TCS",
      "Lunch & Dinners",
      "Visa on Arrival",
      "Other hotel activities",
      "Anything not mentioned in inclusions",
    ],
    hotels: [
      { city: "Bali (Jungle)", name: "Mara Jungle Resort", nights: "01 Night" },
      { city: "Bali", name: "Anathera Resort", nights: "01 Night" },
      { city: "Gili Trawangan", name: "Ombak Gili", nights: "02 Nights" },
      { city: "Bali", name: "Bintang Bali", nights: "02 Nights" },
    ],
    transportation:
      "Private ground transfers, inter-hotel transfers, Ekajaya fast boat between Padang Bai and Gili Trawangan, and Cidomo cart transfers in Gili.",
    importantInfo: [
      "Surcharge applicable for gala dinner at hotel for Christmas / New Year Eve celebration if any.",
      "Minimum 2 pax required.",
    ],
    terms: [
      "Valid for minimum 2 passengers travelling together.",
      "Festive gala dinner surcharges at resorts apply separately where mandated by properties.",
      "Contact Euro Asia Travel & Events DMC to confirm live festive room inventory.",
    ],
  },
  {
    slug: "south-korea",
    title: "South Korea Discovery",
    subtitle: "Seoul, Busan & Jeju Island Complete Air-Inclusive Journey",
    country: "South Korea",
    destination: "Seoul • Busan • Jeju",
    region: "South Korea",
    categories: ["Group Tours", "International Holidays"],
    duration: "8 Nights / 9 Days",
    stayBreakdown: [
      "04 Nights Seoul",
      "02 Nights Busan",
      "02 Nights Jeju",
    ],
    startingPrice: "INR 1,89,999",
    priceNote: "Per person on double sharing (historical advertised rate; requires confirmation)",
    pricingTiers: [
      { label: "Per Person on Double Sharing", price: "INR 1,89,999" },
    ],
    status: "Requires Confirmation",
    published: true,
    featured: true,
    heroImage: "/images/packages/south-korea-seoul.webp",
    cardImage: "/images/packages/south-korea-seoul.webp",
    gallery: [
      "/images/packages/south-korea-seoul.webp",
      "/images/packages/south-korea-seoul.jpg",
    ],
    imageAlt: "Visitors walking through Gyeongbokgung Palace with spring blossoms in Seoul, South Korea",
    overview:
      "An 8-night / 9-day South Korea itinerary spanning Seoul (4 nights), Busan (2 nights), and Jeju Island (2 nights), inclusive of international economy return airfare, domestic flights, hotel accommodations, daily breakfast, and guided sightseeing.",
    highlights: [
      "International economy return airfare and domestic economy airfare included",
      "04 nights in Seoul, 02 nights in Busan, and 02 nights in Jeju",
      "Daily hotel breakfast with sightseeing and transfers per detailed itinerary",
      "Supported by Euro Asia's Seoul regional office",
    ],
    itinerary: [],
    inclusions: [
      "International Economy Class Return Airfare",
      "Domestic Economy Class Airfare",
      "04 Nights Accommodation in Seoul",
      "02 Nights Accommodation in Busan",
      "02 Nights Accommodation in Jeju",
      "Daily Breakfast at Hotel",
      "Sightseeing and Transfers as per Detailed Itinerary",
    ],
    exclusions: ["GST, TCS & Visa charges (extra)"],
    accommodationNote:
      "Handpicked hotels across Seoul (4N), Busan (2N), and Jeju (2N) with daily breakfast. Contact us for exact property list.",
    transportation:
      "International economy return airfare, domestic economy airfare, and ground transfers as per detailed itinerary.",
    importantInfo: [
      "Day-by-day sightseeing schedule is provided upon enquiry—contact us for details.",
      "Extra charges apply for GST, TCS, and South Korea visa.",
      "Displayed price is a historical advertised rate and requires live confirmation.",
    ],
    terms: [
      "Rates are per person on a double-sharing basis.",
      "GST, TCS, and Visa fees are extra.",
      "Subject to airfare and hotel availability at the time of booking confirmation.",
    ],
  },
  {
    slug: "dubai",
    title: "Dubai — 4 Nights / 5 Days",
    subtitle: "Burj Khalifa, Marina Dhow Cruise, Desert Safari & Abu Dhabi",
    country: "United Arab Emirates",
    destination: "Dubai • Abu Dhabi",
    region: "Dubai",
    categories: ["Private Tours", "Group Tours", "International Holidays"],
    duration: "4 Nights / 5 Days",
    minGroupSize: "Minimum 2 Pax",
    startingPrice: "INR 34,999",
    priceNote: "Per person; optional Visa USD 75 (historical advertised rate; requires confirmation)",
    pricingTiers: [{ label: "Cost Per Person", price: "INR 34,999" }],
    optionalAddons: ["Optional UAE Visa: USD 75 per person"],
    status: "Requires Confirmation",
    published: true,
    featured: false,
    heroImage: "/images/packages/dubai-skyline.jpg",
    cardImage: "/images/packages/dubai-skyline.jpg",
    gallery: [
      "/images/packages/dubai-skyline.jpg",
      "/images/experiences/dubai-desert-safari.jpg",
      "/images/packages/dubai-marina.webp",
    ],
    imageAlt: "Burj Khalifa and Dubai skyline across the water at sunset, UAE",
    overview:
      "A 4-night / 5-day Dubai getaway anchored at Citymax Bur Dubai on a breakfast basis, featuring private airport transfers, Marina Dhow Cruise with dinner, Dubai & Abu Dhabi city tours (including the BAPS Temple), Burj Khalifa 124th Floor entry, and a Desert Safari with BBQ dinner.",
    highlights: [
      "04 Nights at Citymax Bur Dubai with daily breakfast",
      "Private arrival and departure airport transfers",
      "Burj Khalifa 124th Floor (Non-Prime Time) & Marina Dhow Cruise with dinner",
      "Desert Safari with BBQ dinner & Abu Dhabi City Tour with BAPS Temple",
    ],
    itinerary: [],
    inclusions: [
      "04 Nights Accommodation (Citymax Bur Dubai)",
      "Daily Breakfast",
      "Airport Transfers Arrival and Departure (Private Basis)",
      "Marina Dhow Cruise with Dinner (SIC Basis)",
      "Half Day Dubai City Tour (SIC Basis)",
      "Burj Khalifa 124th Floor Non-Prime Time (SIC Basis)",
      "Desert Safari with BBQ Dinner (SIC Basis)",
      "Abu Dhabi City Tour with BAPS Temple (SIC Basis)",
    ],
    hotels: [
      {
        city: "Dubai",
        name: "Citymax Bur Dubai",
        nights: "04 Nights",
        mealPlan: "Breakfast Basis",
      },
    ],
    transportation:
      "Private airport arrival and departure transfers; all sightseeing tours on SIC (Seat-in-Coach) basis.",
    importantInfo: [
      "Optional UAE visa cost shown as USD 75 per person.",
      "Day-wise sequence is arranged upon confirmation—contact us for details.",
    ],
    terms: [
      "Valid for minimum 02 pax.",
      "Not valid on peak dates or exhibition periods.",
      "Rooms and rates are subject to availability.",
    ],
  },
  {
    slug: "vietnam-super-deal",
    title: "Vietnam Super Deal (Ex Mumbai)",
    subtitle: "Hanoi, Ha Long Bay, Da Nang & Ho Chi Minh City",
    country: "Vietnam",
    destination: "Hanoi • Ha Long Bay • Da Nang • Ho Chi Minh City",
    region: "Vietnam",
    categories: ["Fixed Departures", "Group Tours", "International Holidays"],
    duration: "8 Days",
    departureCities: ["Mumbai"],
    startingPrice: "INR 1,08,480",
    priceNote: "*PP Ex Mumbai (Day Cruise) / INR 1,16,950* PP (Overnight Cruise) — requires confirmation",
    pricingTiers: [
      { label: "Super Deal Vietnam (Day Cruise, Ex Mumbai)", price: "INR 1,08,480* PP" },
      { label: "Super Deal Vietnam with Ha Long Bay Overnight Cruise (Ex Mumbai)", price: "INR 1,16,950* PP" },
    ],
    status: "Requires Confirmation",
    published: true,
    featured: false,
    heroImage: "/images/locations/marina-lobato-kG7pOXbBfNs-unsplash.jpg",
    cardImage: "/images/locations/marina-lobato-kG7pOXbBfNs-unsplash.jpg",
    gallery: [
      "/images/locations/marina-lobato-kG7pOXbBfNs-unsplash.jpg",
      "/images/experiences/hoi-an-lanterns.jpg",
      "/images/locations/ruslan-bardash-8MhejqEghLk-unsplash.jpg",
    ],
    imageAlt: "Ha Long Bay emerald waters and limestone karsts, Vietnam",
    overview:
      "An 8-day Ex-Mumbai Vietnam circuit covering Hanoi, Ha Long Bay (choice of Day Cruise or Overnight Cruise), Da Nang, and Ho Chi Minh City, complete with return airfare, accommodations, meals, transfers, sightseeing, and travel insurance.",
    highlights: [
      "Incense Village & Hanoi heritage",
      "Ha Long Bay Day Cruise or Overnight Cruise option",
      "Hoi An Ancient Town & Lantern Boat Ride",
      "Ba Na Hills & Golden Bridge",
      "Cu Chi Tunnels in Ho Chi Minh City",
    ],
    itinerary: [],
    inclusions: [
      "Return Airfare (Ex Mumbai)",
      "Hotel Accommodation",
      "Meals as per Itinerary",
      "Ground Transfers",
      "Sightseeing as per Itinerary",
      "Travel Insurance",
    ],
    transportation:
      "Return airfare ex Mumbai and scheduled ground transfers across Hanoi, Ha Long Bay, Da Nang, and Ho Chi Minh City.",
    importantInfo: [
      "Detailed day-wise itinerary available on request.",
    ],
    terms: [
      "Historical advertised Ex-Mumbai pricing; subject to airline seat and cruise availability.",
      "Contact Euro Asia Travel & Events DMC to confirm availability and final inclusions.",
    ],
  },
  // Unpublished / Expired Offers kept in source data pending updated commercial confirmation
  {
    slug: "vietnam",
    title: "Vietnam — The Trinity",
    subtitle: "Ho Chi Minh City, Phu Quoc & Da Nang",
    country: "Vietnam",
    destination: "Ho Chi Minh City • Phu Quoc • Da Nang",
    region: "Vietnam",
    categories: ["International Holidays", "Private Tours"],
    duration: "7 Nights / 8 Days",
    stayBreakdown: [
      "2N Ho Chi Minh City",
      "3N Phu Quoc",
      "2N Da Nang",
    ],
    minGroupSize: "Minimum 2 Pax travelling together",
    startingPrice: "USD 645",
    priceNote: "Historical advertised rate per person (Offer Expired)",
    status: "Expired",
    published: false,
    featured: false,
    heroImage: "/images/locations/ruslan-bardash-8MhejqEghLk-unsplash.jpg",
    cardImage: "/images/locations/ruslan-bardash-8MhejqEghLk-unsplash.jpg",
    imageAlt: "Ninh Binh limestone waterways in Vietnam",
    overview:
      "7-night / 8-day multi-region Vietnam program covering Ho Chi Minh City, Phu Quoc, and Da Nang, awaiting updated seasonal pricing.",
    itinerary: [],
    inclusions: [
      "2N Ho Chi Minh City",
      "3N Phu Quoc",
      "2N Da Nang",
      "3★ Hotel Accommodation",
      "Cu Chi Tunnel & Half-Day City Tour",
      "VinWonders & VinSafari – Private Transfer",
      "Cable Car & 3-Island Speedboat Tour",
      "Hoi An & Coconut Jungle Sightseeing",
      "Ba Na Hills with Golden Bridge",
      "Tours & Transfers as per itinerary",
      "Complimentary Mineral Water",
    ],
    exclusions: ["Domestic & International Airfare"],
    transportation: "Private transfers and scheduled sightseeing tours as per itinerary.",
    importantInfo: [
      "Awaiting updated seasonal pricing and confirmation.",
    ],
    terms: [
      "Minimum 2 Pax travelling together.",
      "Not valid during exhibitions or peak dates.",
      "Unpublished pending updated commercial confirmation.",
    ],
  },
  {
    slug: "bulgaria-romania",
    title: "Discovery Tour: Bulgaria & Romania",
    subtitle: "7 Nights / 8 Days Guided European Heritage Circuit",
    country: "Bulgaria & Romania",
    destination: "Bulgaria • Romania",
    region: "Romania",
    categories: ["Group Tours", "International Holidays"],
    duration: "7 Nights / 8 Days",
    minGroupSize: "GIT | Min 10 Adults",
    startingPrice: "EUR 1,949",
    priceNote: "Historical advertised rate per adult on double sharing (Offer Expired)",
    status: "Expired",
    published: false,
    featured: false,
    heroImage: "/images/packages/bulgaria-romania-bran.jpg",
    cardImage: "/images/packages/bulgaria-romania-bran.jpg",
    imageAlt: "Bran Castle on a wooded hilltop in Romania",
    overview:
      "7-night / 8-day Discovery Tour across Bulgaria and Romania with 4-star hotels, all meals, airport transfers, and an English-speaking guide, awaiting updated pricing.",
    itinerary: [],
    inclusions: [
      "Accommodation in 4★ Hotel",
      "Airport Transfers",
      "English Speaking Guide",
      "All Meals Included",
    ],
    transportation: "Airport transfers and group touring transport as per itinerary.",
    importantInfo: [
      "Awaiting updated seasonal pricing and confirmation.",
    ],
    terms: [
      "Per adult on double sharing; GIT minimum 10 adults.",
      "Unpublished pending confirmation of updated pricing.",
    ],
  },
];

export const PUBLISHED_PACKAGES = TRAVEL_PACKAGES.filter((pkg) => pkg.published);

export function getPackageBySlug(slug: string): TravelPackage | undefined {
  return TRAVEL_PACKAGES.find((pkg) => pkg.slug === slug && pkg.published);
}
