import type { IconName } from "@/components/ui/Icon";

export type ProjectImage = {
  /** Path under /public, e.g. "/images/projects/bbmp-1.jpg" */
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ServiceCategory =
  | "Manpower Supply"
  | "Engineering Manpower"
  | "Staffing Support"
  | "Equipment and Digital Infrastructure";

export type Project = {
  slug: string;
  title: string;
  organisation: string;
  /** Short form used in badges and the home page showcase. */
  acronym: string;
  sector: string;
  category: ServiceCategory;
  location: string;
  icon: IconName;
  description: string;
  /** Authentic project photographs. Leave empty until real photos are supplied. */
  images: ProjectImage[];
};

/**
 * Engagements documented in the company presentation.
 * Do not add dates, contract values or scope that the source material does not establish.
 */
export const projects: Project[] = [
  {
    slug: "bbmp",
    title: "BBMP East Zone and Head Office",
    organisation: "Bruhat Bengaluru Mahanagara Palike",
    acronym: "BBMP",
    sector: "Urban local body",
    category: "Manpower Supply",
    location: "Bengaluru",
    icon: "civic",
    description:
      "Manpower deployed in support of the BBMP East Zone and the BBMP Head Office in Bengaluru.",
    images: [],
  },
  {
    slug: "hdmc",
    title: "HDMC Manpower Deployment",
    organisation: "Hubballi-Dharwad Municipal Corporation",
    acronym: "HDMC",
    sector: "Urban local body",
    category: "Manpower Supply",
    location: "Hubballi-Dharwad",
    icon: "workforce",
    description:
      "Deployment of manpower for the Hubballi-Dharwad Municipal Corporation, extending our operations beyond Bengaluru into North Karnataka.",
    images: [],
  },
  {
    slug: "bswml",
    title: "BSWML Engineering Manpower",
    organisation: "Bengaluru Solid Waste Management Limited",
    acronym: "BSWML",
    sector: "Public-sector company",
    category: "Engineering Manpower",
    location: "Bengaluru",
    icon: "engineering",
    description:
      "Supply of engineering manpower to Bengaluru Solid Waste Management Limited.",
    images: [],
  },
  {
    slug: "krdcl",
    title: "KRDCL Staffing Support",
    organisation: "Karnataka Road Development Corporation Limited",
    acronym: "KRDCL",
    sector: "State public-sector undertaking",
    category: "Staffing Support",
    location: "Karnataka",
    icon: "recruit",
    description:
      "Staffing support provided to the Karnataka Road Development Corporation Limited.",
    images: [],
  },
  {
    slug: "digital-infrastructure",
    title: "Digital Infrastructure and Equipment Supply",
    organisation: "Institutions and public bodies",
    acronym: "Supply",
    sector: "Institutional supply",
    category: "Equipment and Digital Infrastructure",
    location: "Karnataka",
    icon: "infrastructure",
    description:
      "Supply of electronic equipment such as LED TVs, projectors, cameras, printers and computers, together with digital libraries, digital school infrastructure, and solar and high-mast solutions.",
    images: [],
  },
];

export const projectCategories: ServiceCategory[] = [
  "Manpower Supply",
  "Engineering Manpower",
  "Staffing Support",
  "Equipment and Digital Infrastructure",
];
