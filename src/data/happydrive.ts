export type FleetCategory = "all" | "suv" | "hatchback-sedan" | "bike";

export interface Vehicle {
  id: string;
  name: string;
  category: Exclude<FleetCategory, "all">;
  categoryLabel: string;
  transmission: string;
  fuel: string;
  seats: string;
  demoDailyRate: number;
  idealFor: string;
  image: string;
}

export interface PickupZone {
  id: string;
  label: string;
  fee: number;
  note: string;
}

export interface ExpeditionRoute {
  id: string;
  destination: string;
  distance: string;
  driveTime: string;
  recommended: string;
  image: string;
}

export interface RiderReview {
  id: string;
  name: string;
  trip: string;
  quote: string;
}

export const BUSINESS_INFO = {
  name: "Happydrive Rentals",
  tagline: "Self-Drive Cars & Bikes · Guwahati",
  address: "H. No. 49, Kundil Nagar, Basistha Chariali Road (Beside Prity Store), Guwahati, Assam 781029",
  shortAddress: "Basistha Chariali, Guwahati 781029",
  phoneDisplay: "+91 93959 58055",
  phoneRaw: "919395958055",
  mapsUrl: "https://maps.app.goo.gl/5mA9JqCrgBxWUHLe7",
  hours: "Open 24×7",
  rating: "4.8★",
  reviewCount: "200+ local reviews",
  heroImage: "/images/hero-road.jpg",
};

export const PICKUP_ZONES: PickupZone[] = [
  {
    id: "basistha",
    label: "Basistha Chariali Hub",
    fee: 0,
    note: "Free 24×7 pickup",
  },
  {
    id: "airport",
    label: "LGBI Airport Delivery",
    fee: 400,
    note: "Demo delivery add-on",
  },
  {
    id: "railway",
    label: "Guwahati Railway Station",
    fee: 250,
    note: "Demo delivery add-on",
  },
];

export const FLEET: Vehicle[] = [
  {
    id: "thar-4x4",
    name: "Mahindra Thar 4×4",
    category: "suv",
    categoryLabel: "SUV & 4×4",
    transmission: "Manual / AT",
    fuel: "Diesel",
    seats: "4 Seats",
    demoDailyRate: 3800,
    idealFor: "Meghalaya & Tawang mountain passes",
    image: "/images/thar.jpg",
  },
  {
    id: "innova-crysta",
    name: "Toyota Innova Crysta",
    category: "suv",
    categoryLabel: "SUV & 4×4",
    transmission: "Manual",
    fuel: "Diesel",
    seats: "7 Seats",
    demoDailyRate: 3400,
    idealFor: "Family & group Kaziranga trips",
    image: "/images/innova.jpg",
  },
  {
    id: "swift",
    name: "Maruti Suzuki Swift",
    category: "hatchback-sedan",
    categoryLabel: "Hatchbacks & Sedans",
    transmission: "Manual",
    fuel: "Petrol",
    seats: "5 Seats",
    demoDailyRate: 1600,
    idealFor: "Guwahati city & Shillong weekend runs",
    image: "/images/swift.jpg",
  },
  {
    id: "dzire",
    name: "Maruti Dzire Sedan",
    category: "hatchback-sedan",
    categoryLabel: "Hatchbacks & Sedans",
    transmission: "Manual / AMT",
    fuel: "Petrol",
    seats: "5 Seats",
    demoDailyRate: 1850,
    idealFor: "Airport transfers & highway comfort",
    image: "/images/dzire.jpg",
  },
  {
    id: "himalayan",
    name: "Royal Enfield Himalayan",
    category: "bike",
    categoryLabel: "Bikes & Scooters",
    transmission: "5-Speed",
    fuel: "Petrol",
    seats: "2 Riders",
    demoDailyRate: 1300,
    idealFor: "Cherrapunji & Dawki solo/duo rides",
    image: "/images/himalayan.jpg",
  },
  {
    id: "activa-6g",
    name: "Honda Activa 6G",
    category: "bike",
    categoryLabel: "Bikes & Scooters",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: "2 Riders",
    demoDailyRate: 600,
    idealFor: "Quick errands & Guwahati city commute",
    image: "/images/activa.jpg",
  },
];

export const EXPEDITION_ROUTES: ExpeditionRoute[] = [
  {
    id: "shillong-dawki",
    destination: "Shillong & Dawki",
    distance: "175 km",
    driveTime: "4.5 hrs",
    recommended: "Swift / Thar 4×4",
    image: "/images/dawki.jpg",
  },
  {
    id: "kaziranga",
    destination: "Kaziranga National Park",
    distance: "195 km",
    driveTime: "4 hrs",
    recommended: "Innova Crysta",
    image: "/images/innova.jpg",
  },
  {
    id: "tawang",
    destination: "Tawang Circuit",
    distance: "445 km",
    driveTime: "12+ hrs",
    recommended: "Thar 4×4 / Himalayan",
    image: "/images/himalayan.jpg",
  },
];

export const RIDER_REVIEWS: RiderReview[] = [
  {
    id: "r1",
    name: "Anirban Das",
    trip: "Guwahati to Shillong · Self-Drive",
    quote:
      "Picked up a clean hatchback from Basistha Chariali at 6 AM. Paperwork took ten minutes and the car handled the hills smoothly.",
  },
  {
    id: "r2",
    name: "Priya Sharma",
    trip: "LGBI Airport Pickup · SUV",
    quote:
      "Helpful team and 24×7 support on WhatsApp. Having the car delivered right outside the airport saved our family an hour.",
  },
  {
    id: "r3",
    name: "Rohan Kalita",
    trip: "Dawki Weekend · Bike Rental",
    quote:
      "Well-maintained two-wheeler and straightforward return process. Easily one of the most reliable rental spots in Guwahati.",
  },
];
