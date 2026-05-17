// ===== Item Categories (Academic Resources) =====

export type ItemType =
  | "books"
  | "drawing"
  | "labcoats"
  | "labequip"
  | "calculators"
  | "devices";

export interface ItemCategory {
  type: ItemType;
  label: string;
  icon: string;
  color: string;
  basePoints: number;
  count: number;
  /** Estimated market value used for price-guard logic */
  marketValueEstimate: number;
}

export const itemCategories: ItemCategory[] = [
  {
    type: "books",
    label: "Books & Reference Manuals",
    icon: "📚",
    color: "#3B82F6",
    basePoints: 15,
    count: 187,
    marketValueEstimate: 400,
  },
  {
    type: "drawing",
    label: "Drawing & Drafting Instruments",
    icon: "📐",
    color: "#F59E0B",
    basePoints: 20,
    count: 64,
    marketValueEstimate: 600,
  },
  {
    type: "labcoats",
    label: "Workshop & Lab Coats",
    icon: "🧥",
    color: "#8B5CF6",
    basePoints: 20,
    count: 42,
    marketValueEstimate: 350,
  },
  {
    type: "labequip",
    label: "Electronic Lab Equipment",
    icon: "🔬",
    color: "#10B981",
    basePoints: 25,
    count: 31,
    marketValueEstimate: 2000,
  },
  {
    type: "calculators",
    label: "Scientific Calculators",
    icon: "🔢",
    color: "#06B6D4",
    basePoints: 10,
    count: 53,
    marketValueEstimate: 1200,
  },
  {
    type: "devices",
    label: "Refurbished Technical Devices",
    icon: "💻",
    color: "#F472B6",
    basePoints: 25,
    count: 18,
    marketValueEstimate: 3000,
  },
];

// ===== Departments =====

export const departments = [
  "Civil",
  "Mechanical",
  "Electrical",
  "Chemical",
  "ETE",
  "CSE",
  "IPE",
  "Instrumentation",
  "MCA",
  "M.Tech",
  "Ph.D.",
] as const;

export type Department = (typeof departments)[number];

// ===== Exchange Status =====

export type ExchangeStatus =
  | "PENDING"
  | "LISTED"
  | "UNDER_REVIEW"
  | "VERIFIED"
  | "AVAILABLE"
  | "EXCHANGED";

// ===== Listing Type =====

export type ListingType = "free" | "sell";

// ===== Exchange Item =====

export interface ExchangeItem {
  id: string;
  title: string;
  category: ItemType;
  condition: 1 | 2 | 3 | 4 | 5;
  status: ExchangeStatus;
  assetTag?: string;
  department: Department;
  donor: string;
  /** Stable user ID of the donor — used to filter 'My Activity' */
  donorId?: string;
  date: string;
  impactScore: number;
  /** "free" or "sell" */
  listingType?: ListingType;
  /** Price in ₹ — only relevant when listingType === "sell" */
  price?: number;
  /** Whether the item triggered a high-price warning */
  highPriceWarning?: boolean;
  description?: string;
}

// ===== Dashboard Metrics =====

export interface DashboardMetrics {
  totalItemsExchanged: number;
  totalImpactScore: number;
  certificatesIssued: number;
  activeListings: number;
  sdg12Progress: number; // items diverted (target: 500)
  sdg4Beneficiaries: number;
  streakDays: number;
  donorsCount: number;
}

// ===== Certification Tiers =====

export interface CertTier {
  name: string;
  title: string;
  threshold: number;
  color: string;
  icon: string;
}

export const certificationTiers: CertTier[] = [
  {
    name: "standard",
    title: "The Contributor",
    threshold: 1,
    color: "#10B981",
    icon: "🌱",
  },
  {
    name: "silver",
    title: "The Leader",
    threshold: 10,
    color: "#94A3B8",
    icon: "🥈",
  },
  {
    name: "golden",
    title: "The Resource Steward",
    threshold: 25,
    color: "#F59E0B",
    icon: "🏆",
  },
];

// ===== SDG Goals =====

export interface SDGGoal {
  number: number;
  title: string;
  description: string;
  target: string;
  targetValue: number;
  currentValue: number;
  color: string;
  icon: string;
}

export const sdgGoals: SDGGoal[] = [
  {
    number: 12,
    title: "Responsible Consumption & Production",
    description:
      "Diverting technical resources from waste through the institutional circular loop.",
    target: "500+ items diverted by Dec 2026",
    targetValue: 500,
    currentValue: 395,
    color: "#D4A017",
    icon: "♻️",
  },
  {
    number: 4,
    title: "Quality Education",
    description:
      "Reducing the financial barrier of technical gear for 100% of the junior intake.",
    target: "100% junior access to essential gear",
    targetValue: 100,
    currentValue: 73,
    color: "#C5192D",
    icon: "📖",
  },
  {
    number: 17,
    title: "Partnerships for the Goals",
    description:
      "Institutional collaboration between AEC CSE Dept, MSSC, and the Millennium Fellowship.",
    target: "Cross-department participation from all 11 depts",
    targetValue: 11,
    currentValue: 8,
    color: "#19486A",
    icon: "🤝",
  },
];

// ===== MSSC Centre =====

export const msscCentre = {
  name: "MSSC Resource Hub",
  location: "Top Floor, AEC Canteen",
  institution: "Assam Engineering College, Guwahati",
  coordinator: "Priyanuj Das, CSE Coordinator",
  hours: "Mon-Fri: 10:00 AM – 4:00 PM",
  email: "mssc@aec.ac.in",
};

// ===== Default Metrics =====

export const defaultMetrics: DashboardMetrics = {
  totalItemsExchanged: 395,
  totalImpactScore: 8_420,
  certificatesIssued: 47,
  activeListings: 32,
  sdg12Progress: 395,
  sdg4Beneficiaries: 218,
  streakDays: 14,
  donorsCount: 163,
};

// ===== Mock Catalog Items =====

export const catalogItems: ExchangeItem[] = [
  {
    id: "RC-0401",
    title: "Engineering Mathematics Vol. I — B.S. Grewal",
    category: "books",
    condition: 4,
    status: "AVAILABLE",
    assetTag: "RC-0401",
    department: "CSE",
    donor: "Ananya S. (6th Sem)",
    date: "2026-04-14",
    impactScore: 15,
    listingType: "free",
  },
  {
    id: "RC-0398",
    title: "Full Drawing Instrument Set (Drafter + Compass)",
    category: "drawing",
    condition: 3,
    status: "AVAILABLE",
    assetTag: "RC-0398",
    department: "Mechanical",
    donor: "Rahul K. (4th Sem)",
    date: "2026-04-13",
    impactScore: 20,
    listingType: "free",
  },
  {
    id: "RC-0392",
    title: "White Lab Coat — Size M",
    category: "labcoats",
    condition: 4,
    status: "AVAILABLE",
    assetTag: "RC-0392",
    department: "Chemical",
    donor: "Priya D. (8th Sem)",
    date: "2026-04-12",
    impactScore: 25,
    listingType: "free",
  },
  {
    id: "RC-0387",
    title: "Digital Multimeter (Fluke 17B+)",
    category: "labequip",
    condition: 5,
    status: "AVAILABLE",
    assetTag: "RC-0387",
    department: "ETE",
    donor: "Vikash M. (6th Sem)",
    date: "2026-04-11",
    impactScore: 30,
    listingType: "sell",
    price: 450,
  },
  {
    id: "RC-0381",
    title: "Casio fx-991EX Scientific Calculator",
    category: "calculators",
    condition: 4,
    status: "AVAILABLE",
    assetTag: "RC-0381",
    department: "Civil",
    donor: "Deepa R. (4th Sem)",
    date: "2026-04-10",
    impactScore: 10,
    listingType: "sell",
    price: 300,
  },
  {
    id: "RC-0375",
    title: "Arduino Uno R3 + Breadboard Kit",
    category: "devices",
    condition: 3,
    status: "AVAILABLE",
    assetTag: "RC-0375",
    department: "CSE",
    donor: "Sourav B. (8th Sem)",
    date: "2026-04-09",
    impactScore: 25,
    listingType: "free",
  },
  {
    id: "RC-0370",
    title: "Data Structures & Algorithms — Cormen (CLRS)",
    category: "books",
    condition: 5,
    status: "AVAILABLE",
    assetTag: "RC-0370",
    department: "CSE",
    donor: "Mridul H. (6th Sem)",
    date: "2026-04-08",
    impactScore: 20,
    listingType: "free",
  },
  {
    id: "RC-0365",
    title: "Soldering Station Kit (Temperature Controlled)",
    category: "labequip",
    condition: 4,
    status: "AVAILABLE",
    assetTag: "RC-0365",
    department: "Electrical",
    donor: "Barsha G. (8th Sem)",
    date: "2026-04-07",
    impactScore: 25,
    listingType: "free",
  },
  {
    id: "RC-0358",
    title: "Engineering Mechanics — R.S. Khurmi",
    category: "books",
    condition: 3,
    status: "EXCHANGED",
    assetTag: "RC-0358",
    department: "Mechanical",
    donor: "Kamal N. (4th Sem)",
    date: "2026-04-06",
    impactScore: 15,
    listingType: "free",
  },
  {
    id: "RC-0350",
    title: "Mini Drafter (A3 Size)",
    category: "drawing",
    condition: 2,
    status: "EXCHANGED",
    assetTag: "RC-0350",
    department: "Civil",
    donor: "Jonali P. (6th Sem)",
    date: "2026-04-05",
    impactScore: 20,
    listingType: "free",
  },
  {
    id: "RC-0345",
    title: "Raspberry Pi 4 Model B (4GB)",
    category: "devices",
    condition: 4,
    status: "PENDING",
    department: "Instrumentation",
    donor: "Nitin S. (8th Sem)",
    date: "2026-04-15",
    impactScore: 30,
    listingType: "sell",
    price: 2500,
    highPriceWarning: true,
  },
  {
    id: "RC-0340",
    title: "Blue Lab Coat — Size L",
    category: "labcoats",
    condition: 5,
    status: "PENDING",
    department: "IPE",
    donor: "Rashmi T. (4th Sem)",
    date: "2026-04-16",
    impactScore: 25,
    listingType: "free",
  },
];

// ===== Recent Exchange Activity =====

export const recentExchanges: ExchangeItem[] = catalogItems
  .filter((item) => item.status === "EXCHANGED" || item.status === "AVAILABLE")
  .slice(0, 8);

// ===== Impact Score Calculator =====

export function calculateImpactScore(
  category: ItemType,
  condition: number,
  role: "donor" | "recipient"
): number {
  const cat = itemCategories.find((c) => c.type === category);
  if (!cat) return 0;

  let score = cat.basePoints;
  const roleMultiplier = role === "donor" ? 1.2 : 1.0;
  const qualityBonus = condition >= 4 ? 5 : 0;

  score = Math.round(score * roleMultiplier + qualityBonus);
  return score;
}

// ===== Price Guard =====

/** Returns true if price exceeds 60% of the estimated market value */
export function checkHighPrice(category: ItemType, price: number): boolean {
  const cat = itemCategories.find((c) => c.type === category);
  if (!cat) return false;
  return price > cat.marketValueEstimate * 0.6;
}
