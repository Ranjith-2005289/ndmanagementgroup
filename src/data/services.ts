import type { IconName } from "@/components/ui/Icon";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  summary: string;
  description: string;
  capabilities: string[];
  /** Product or solution examples documented in the company presentation. */
  examples?: string[];
  /** Manpower and recruitment services are emphasised on the Services page. */
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "manpower-supply",
    title: "Manpower Supply",
    icon: "workforce",
    featured: true,
    summary:
      "Screened personnel deployed to client sites for administrative, technical and operational roles.",
    description:
      "We supply personnel to government departments, public bodies and organisations, matching each deployment to the role, location and working pattern the client specifies. Candidates are screened before deployment and supported once they are on site.",
    capabilities: [
      "Administrative and office staff",
      "Data entry and computer operators",
      "Technical and engineering personnel",
      "Deployment to client sites across Karnataka",
    ],
  },
  {
    slug: "recruitment-staffing",
    title: "Recruitment and Staffing",
    icon: "recruit",
    featured: true,
    summary:
      "End-to-end recruitment, from understanding the requirement to placing and supporting the candidate.",
    description:
      "Our recruitment process starts with the client's requirement and moves through sourcing, screening and selection to deployment. Screening focuses on the qualifications and suitability each role demands, so that clients receive candidates ready to work.",
    capabilities: [
      "Requirement analysis with the client",
      "Candidate sourcing",
      "Screening and assessment",
      "Selection, onboarding and deployment",
    ],
  },
  {
    slug: "hr-solutions",
    title: "Human Resource Solutions",
    icon: "hr",
    summary:
      "HR support for deployed workforces, so clients can focus on their operations.",
    description:
      "Alongside supply and recruitment, we provide the human resource support that deployed staff need, giving clients a single point of contact for the workforce we place with them.",
    capabilities: [
      "Coordination of deployed personnel",
      "Ongoing support after deployment",
      "A single point of contact for the client",
    ],
  },
  {
    slug: "electronic-goods-supply",
    title: "Electronic Goods and Equipment Supply",
    icon: "devices",
    summary:
      "Supply of electronic goods and equipment for offices, institutions and public bodies.",
    description:
      "We supply electronic goods and equipment for institutional and office use, from display and presentation equipment to computers and printers.",
    capabilities: [
      "Display and presentation equipment",
      "Computing and printing equipment",
      "Imaging equipment",
    ],
    examples: ["LED TVs", "Projectors", "Cameras", "Printers", "Computers"],
  },
  {
    slug: "digital-infrastructure",
    title: "Digital Infrastructure Solutions",
    icon: "infrastructure",
    summary:
      "Digital libraries, digital school infrastructure, and solar and high-mast solutions.",
    description:
      "We supply infrastructure that brings digital learning and lighting to institutions and public spaces, including digital libraries, digital school infrastructure, and solar and high-mast solutions.",
    capabilities: [
      "Digital libraries",
      "Digital school infrastructure",
      "Solar and high-mast solutions",
    ],
    examples: ["Digital libraries", "Digital school infrastructure", "Solar solutions", "High-mast solutions"],
  },
  {
    slug: "commercial-services",
    title: "Commercial and Related Services",
    icon: "commercial",
    summary:
      "Commercial services that complement our manpower and supply work.",
    description:
      "Our commercial services complement our manpower and supply offering, so clients can bring related requirements to one dependable partner.",
    capabilities: [
      "Commercial supply requirements",
      "Related support services",
    ],
  },
];

export const recruitmentWorkflow = [
  {
    title: "Requirement Understanding",
    description: "We confirm the roles, numbers, qualifications, locations and timelines with the client.",
  },
  {
    title: "Candidate Sourcing",
    description: "We identify candidates who match the requirement.",
  },
  {
    title: "Screening and Assessment",
    description: "Candidates are checked for qualifications and suitability for the role.",
  },
  {
    title: "Candidate Selection",
    description: "Shortlisted candidates are selected against the client's requirement.",
  },
  {
    title: "Deployment",
    description: "Selected personnel are deployed to the client's site.",
  },
  {
    title: "Ongoing Support",
    description: "We stay in contact with the client and the deployed staff after placement.",
  },
] as const;
