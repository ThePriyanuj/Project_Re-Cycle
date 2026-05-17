export interface CircularStage {
  id: string;
  stage: number;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  details: string[];
}

export const circularLoopStages: CircularStage[] = [
  {
    id: "listing",
    stage: 1,
    title: "Listing",
    tagline: "Seniors list their resources",
    description:
      "Seniors (2nd year+) list items via the Re:Cycle platform. Data required: Title, Category, Condition (Scale 1–5), and Photo. This initiates the circular loop.",
    icon: "ClipboardList",
    color: "#34D399",
    details: [
      "Open to all AEC students from 2nd year onwards",
      "Provide item title, category, and condition rating",
      "Upload a clear photo for verification",
      "Items are queued for MSSC coordinator review",
      "Only @aec.ac.in authenticated users can list",
    ],
  },
  {
    id: "review",
    stage: 2,
    title: "Digital Review",
    tagline: "Quality screening by MSSC",
    description:
      "MSSC Coordinators screen listings for quality and institutional relevance, ensuring only useful items enter the loop. This maintains trust and quality standards.",
    icon: "ScanSearch",
    color: "#6EE7B7",
    details: [
      "MSSC coordinators review each listing within 24 hours",
      "Items checked for institutional relevance",
      "Condition rating verified against photos",
      "Items may be returned for better documentation",
      "Approved items proceed to physical intake",
    ],
  },
  {
    id: "intake",
    stage: 3,
    title: "Physical Intake",
    tagline: "Drop off at MSSC Centre",
    description:
      "Approved items are deposited at the MSSC Centre (Top Floor, AEC Canteen). Physical presence ensures accountability and quality verification.",
    icon: "PackageCheck",
    color: "#2DD4BF",
    details: [
      "Drop-off at MSSC Centre, AEC Canteen (Top Floor)",
      "Operating hours: Mon–Fri, 10 AM – 4 PM",
      "Bring your AEC ID for identity verification",
      "Items logged into the physical inventory system",
      "Donors receive an impact score upon deposit",
    ],
  },
  {
    id: "verification",
    stage: 4,
    title: "Verification",
    tagline: "Asset tagging & cataloging",
    description:
      "Staff physically verify the item, assign a unique RC-XXXX Asset Tag, and set status to AVAILABLE. The item is now in the verified catalog.",
    icon: "BadgeCheck",
    color: "#A78BFA",
    details: [
      "Physical condition verified by MSSC staff",
      "Unique RC-XXXX asset tag assigned",
      "Item status set to AVAILABLE in the system",
      "Excellent/Like New items receive +5 bonus points",
      "Item photographed and added to online catalog",
    ],
  },
  {
    id: "acquisition",
    stage: 5,
    title: "Acquisition",
    tagline: "Juniors browse & request",
    description:
      "Juniors browse verified gear, request via the app, and generate a 6-digit Exchange Code. First-come, first-served for available items.",
    icon: "ShoppingBag",
    color: "#F472B6",
    details: [
      "Browse the verified catalog by category or department",
      "Filter by condition, department, or item type",
      "Submit a request to claim an item",
      "6-digit Exchange Code generated automatically",
      "Code is valid for 48 hours to complete handover",
    ],
  },
  {
    id: "exchange",
    stage: 6,
    title: "Closing the Loop",
    tagline: "Handover & certification",
    description:
      "Physical handover at the canteen hub. Coordinator enters the code, marks the item as EXCHANGED, and triggers certificate issuance. The loop is complete.",
    icon: "Award",
    color: "#FB923C",
    details: [
      "Physical handover at the MSSC Centre",
      "Coordinator verifies the 6-digit exchange code",
      "Item status updated to EXCHANGED",
      "Both donor and recipient earn impact points",
      "Certificates auto-generated at milestone thresholds",
    ],
  },
];
