export interface RegionalHub {
  city: string;
  country: string;
  region: "Asia" | "Europe";
  role: string;
  coordinates: { x: number; y: number };
  status: "active";
}

export const REGIONAL_HUBS: RegionalHub[] = [
  {
    city: "London",
    country: "United Kingdom",
    region: "Europe",
    role: "European Operations & Strategic Gateway",
    coordinates: { x: 485, y: 165 },
    status: "active",
  },
  {
    city: "Hyderabad",
    country: "India",
    region: "Asia",
    role: "South Asian Operational Hub & Corporate Desk",
    coordinates: { x: 675, y: 255 },
    status: "active",
  },
  {
    city: "Vietnam",
    country: "Vietnam",
    region: "Asia",
    role: "Southeast Asia Regional DMC & Ground Operations",
    coordinates: { x: 745, y: 270 },
    status: "active",
  },
  {
    city: "Bali",
    country: "Indonesia",
    region: "Asia",
    role: "Island Destination Operations & Leisure Center",
    coordinates: { x: 775, y: 340 },
    status: "active",
  },
];

export interface OfficeLocation {
  id: string;
  number: string;
  name: string;
  city: string;
  country: string;
  region: "ASIA" | "EUROPE";
  officeTitle: string;
  address: string;
  addressLines: string[];
  mapEmbedUrl: string;
  mapTitle: string;
  googleMapsUrl?: string;
}

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "vietnam",
    number: "01",
    name: "Vietnam",
    city: "Hanoi",
    country: "Vietnam",
    region: "ASIA",
    officeTitle: "Vietnam Office",
    address: "311 Vu Tong Phan Str., Thanh Xuan, Hanoi, Vietnam",
    addressLines: [
      "311 Vu Tong Phan Str.",
      "Thanh Xuan",
      "Hanoi",
      "Vietnam",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.0076889825455!2d105.8143516!3d20.9923289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ac93cb4f2c73%3A0x19cdfd1bf5b73e23!2zMzExIFAuIFbFqSBUw7RuZyBQaGFuLCBLaMawxqFuZyDEkMOsbmgsIEjDoCBO4buZaSAxMDAxMCwgVmlldG5hbQ!5e0!3m2!1sen!2sin!4v1791368346758!5m2!1sen!2sin",
    mapTitle: "Google Maps location for Euro Asia Group Vietnam office",
  },
  {
    id: "bali",
    number: "02",
    name: "Bali",
    city: "Bali",
    country: "Indonesia",
    region: "ASIA",
    officeTitle: "Bali Office",
    address:
      "Jl. Mutiara Raya Jimbaran Village/Sub-district, South Kuta District, Badung Regency, Bali, Indonesia",
    addressLines: [
      "Jl. Mutiara Raya Jimbaran Village/Sub-district",
      "South Kuta District",
      "Badung Regency",
      "Bali",
      "Indonesia",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.201112679377!2d115.1707551!3d-8.767140500000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2452093777e65%3A0xb3ac6c81abb49c15!2sTHE%20SAND%20Suites%20%26%20Villas%20-%20Jimbaran!5e0!3m2!1sen!2sin!4v1791368501558!5m2!1sen!2sin",
    mapTitle: "Google Maps location for Euro Asia Group Bali office",
  },
  {
    id: "london",
    number: "03",
    name: "London",
    city: "Southall",
    country: "United Kingdom",
    region: "EUROPE",
    officeTitle: "London Office",
    address: "86A High Street, Southall, England, UB1 3DB",
    addressLines: [
      "86A High Street",
      "Southall",
      "England",
      "UB1 3DB",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.1375949684148!2d-0.3747885243926185!3d51.510691610464136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760d543f119063%3A0x912acd555435fba0!2s86a%20High%20St%2C%20Southall%20UB1%203DB%2C%20UK!5e0!3m2!1sen!2sin!4v1791368624983!5m2!1sen!2sin",
    mapTitle: "Google Maps location for Euro Asia Group London office",
  },
  {
    id: "hyderabad",
    number: "04",
    name: "Hyderabad",
    city: "Hyderabad",
    country: "India",
    region: "ASIA",
    officeTitle: "Hyderabad Office",
    address:
      "H. No. 9-6-3596/77/4, 77/4, Naveen Nagar, Banjara Hills, Hyderabad, India",
    addressLines: [
      "H. No. 9-6-3596/77/4",
      "77/4, Naveen Nagar",
      "Banjara Hills",
      "Hyderabad",
      "India",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7613.9565680556925!2d78.44216812521714!3d17.412829775165857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb973862ad0d91%3A0x6aa1256f705ad4e8!2sNaveen%20Nagar%2C%20Banjara%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1791368775138!5m2!1sen!2sin",
    mapTitle: "Google Maps location for Euro Asia Group Hyderabad office",
  },
];
