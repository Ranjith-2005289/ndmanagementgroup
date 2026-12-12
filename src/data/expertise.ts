import type { IconName } from "@/components/ui/Icon";

export type ExpertiseArea = {
  slug: string;
  title: string;
  icon: IconName;
  description: string;
  points: string[];
  /** Slugs from src/data/projects.ts that document this capability. */
  projectSlugs: string[];
};

export const expertiseAreas: ExpertiseArea[] = [
  {
    slug: "public-sector",
    title: "Government and public-sector manpower support",
    icon: "civic",
    description:
      "Our documented engagements are with municipal corporations and state public-sector organisations, where staff must be deployed reliably and in line with the client's requirements.",
    points: [
      "Manpower for municipal zone and head offices",
      "Deployment outside Bengaluru",
      "Support for public-sector companies",
    ],
    projectSlugs: ["bbmp", "hdmc", "krdcl", "bswml"],
  },
  {
    slug: "administrative",
    title: "Administrative and office staffing",
    icon: "briefcase",
    description:
      "Office and administrative personnel who keep departments and offices running day to day.",
    points: ["Office assistants and administrative staff", "Front-office and clerical support"],
    projectSlugs: [],
  },
  {
    slug: "technical",
    title: "Technical staffing",
    icon: "settings",
    description:
      "Personnel with the technical skills a role requires, screened for the relevant qualifications before deployment.",
    points: ["Role-specific screening", "Deployment to technical functions"],
    projectSlugs: [],
  },
  {
    slug: "data-entry",
    title: "Data entry and computer operations",
    icon: "monitor",
    description:
      "Data entry and computer operators for departments that run on accurate, timely records.",
    points: ["Data entry operators", "Computer operators"],
    projectSlugs: [],
  },
  {
    slug: "engineering",
    title: "Engineering manpower",
    icon: "engineering",
    description:
      "Engineering personnel supplied to public-sector organisations, as in our work with Bengaluru Solid Waste Management Limited.",
    points: ["Engineering manpower supply", "Support for operational programmes"],
    projectSlugs: ["bswml"],
  },
  {
    slug: "supply",
    title: "Electronic goods and digital infrastructure supply",
    icon: "devices",
    description:
      "Supply of electronic equipment and digital infrastructure for institutions, schools and public spaces.",
    points: [
      "LED TVs, projectors, cameras, printers and computers",
      "Digital libraries and digital school infrastructure",
      "Solar and high-mast solutions",
    ],
    projectSlugs: ["digital-infrastructure"],
  },
];
