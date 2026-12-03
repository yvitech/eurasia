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
    city: "Amsterdam",
    country: "Netherlands",
    region: "Europe",
    role: "European Operations & Strategic Gateway",
    coordinates: { x: 495, y: 160 },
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
    city: "Hanoi",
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
  {
    city: "Seoul",
    country: "South Korea",
    region: "Asia",
    role: "East Asia Operations & Partner Liaison",
    coordinates: { x: 795, y: 175 },
    status: "active",
  },
  {
    city: "Tokyo",
    country: "Japan",
    region: "Asia",
    role: "East Asia Ground Operations & Partner Desk",
    coordinates: { x: 865, y: 215 },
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
  phone?: string;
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
    id: "netherlands",
    number: "03",
    name: "Netherlands",
    city: "Amsterdam",
    country: "Netherlands",
    region: "EUROPE",
    officeTitle: "Netherlands Office",
    address: "Graaf Engelbrechtlaan 13, leidschendam. Amsterdam, Netherlands",
    addressLines: [
      "Graaf Engelbrechtlaan 13",
      "Leidschendam",
      "Amsterdam, Netherlands",
    ],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Graaf+Engelbrechtlaan+13,+Leidschendam,+Netherlands&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapTitle: "Google Maps location for Euro Asia Group Netherlands office",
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
      "HNo. 9-6/3, 596/77, Road #1, Banjara Hills, Hyderabad – 500034, India",
    addressLines: [
      "HNo. 9-6/3, 596/77",
      "Road #1, Banjara Hills",
      "Hyderabad – 500034",
      "India",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7613.9565680556925!2d78.44216812521714!3d17.412829775165857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb973862ad0d91%3A0x6aa1256f705ad4e8!2sNaveen%20Nagar%2C%20Banjara%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1791368775138!5m2!1sen!2sin",
    mapTitle: "Google Maps location for Euro Asia Group Hyderabad office",
  },
  {
    id: "japan",
    number: "05",
    name: "Japan",
    city: "Tokyo",
    country: "Japan",
    region: "ASIA",
    officeTitle: "Japan Office",
    address: "2-2-42 Harumi, Chuo-ku, Tokyo 104-0053, Japan",
    addressLines: [
      "2-2-42 Harumi, Chuo-ku",
      "Tokyo 104-0053",
      "Japan",
    ],
    phone: "+81-3-5858-5838",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=2-2-42+Harumi,+Chuo-ku,+Tokyo+104-0053,+Japan&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapTitle: "Google Maps location for Euro Asia Group Japan office",
  },
  {
    id: "south-korea",
    number: "06",
    name: "South Korea",
    city: "Seoul",
    country: "South Korea",
    region: "ASIA",
    officeTitle: "South Korea Office",
    address: "91, Saemunan-ro, Jongno-gu, Seoul, Republic of Korea",
    addressLines: [
      "91, Saemunan-ro",
      "Jongno-gu, Seoul",
      "Republic of Korea",
    ],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=91,+Saemunan-ro,+Jongno-gu,+Seoul,+Republic+of+Korea&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapTitle: "Google Maps location for Euro Asia Group South Korea office",
  },
];
