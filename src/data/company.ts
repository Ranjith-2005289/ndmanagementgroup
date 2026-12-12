import type { IconName } from "@/components/ui/Icon";

export type TimelineEntry = {
  /** Display label: a year, or "Today" when the source gives no year. */
  label: string;
  title: string;
  description: string;
};

/** Office history as documented in the company presentation. */
export const history: TimelineEntry[] = [
  {
    label: "Dec 2017",
    title: "ND Management is established",
    description:
      "The company is founded in Bengaluru to provide manpower and commercial services.",
  },
  {
    label: "2018",
    title: "Office relocates to KR Puram",
    description: "Operations move to a new office in KR Puram, Bengaluru.",
  },
  {
    label: "2021",
    title: "Move to Wilson Garden",
    description: "The office shifts to Wilson Garden, Bengaluru.",
  },
  {
    label: "Today",
    title: "Mittal Towers, MG Road",
    description:
      "The company operates from Unit No. 506, B Wing, Mittal Towers, on MG Road in central Bengaluru.",
  },
];

export const introduction = {
  heading: "A dependable workforce partner, built in Bengaluru",
  paragraphs: [
    "ND Management was established in December 2017 to provide manpower and commercial services. From its first office in Bengaluru, the company has grown into a provider of manpower supply, recruitment and staffing, human resource solutions, and electronic goods and digital infrastructure supply.",
    "Our work with public bodies such as BBMP, HDMC, KRDCL and BSWML has taken our teams from Bengaluru to other parts of Karnataka. Each move of our office, from KR Puram to Wilson Garden and now to Mittal Towers on MG Road, has followed the growth of that work.",
  ],
};

/*
 * VISION, MISSION AND VALUES
 * Written from the brief because the presentation was not available.
 * Replace with the company's official wording when it is supplied.
 */
export const vision =
  "To be a trusted manpower and commercial services partner for organisations across Karnataka, known for reliable people and dependable delivery.";

export const mission =
  "To understand each client's requirement, supply carefully screened personnel and quality products, and support every deployment so that our clients' operations run smoothly.";

export type Value = { title: string; description: string; icon: IconName };

export const coreValues: Value[] = [
  {
    title: "Reliability",
    description: "We deploy the people and deliver the supplies we commit to.",
    icon: "shield",
  },
  {
    title: "Quality",
    description: "Screening and checks come before every deployment and delivery.",
    icon: "badge",
  },
  {
    title: "Integrity",
    description: "We work transparently with clients and with the people we place.",
    icon: "handshake",
  },
  {
    title: "Client focus",
    description: "Every engagement starts from the client's actual requirement.",
    icon: "target",
  },
];

export const managementApproach = [
  {
    title: "Requirement first",
    description:
      "Each engagement begins by confirming roles, numbers, locations and timelines with the client.",
  },
  {
    title: "Structured screening",
    description:
      "Candidates are assessed for the qualifications and suitability the role needs before they are deployed.",
  },
  {
    title: "Support after deployment",
    description:
      "We stay in contact with clients and deployed staff so issues are resolved quickly.",
  },
];

export const qualityAssurance = {
  heading: "Quality built into the process",
  body: "Our quality-focused screening and deployment practices are supported by management systems certified to ISO 9001:2015 for quality management and ISO 45001:2018 for occupational health and safety.",
};

export type Highlight = { label: string; value: string; detail: string; icon: IconName };

/** Verified highlights only. No invented figures. */
export const highlights: Highlight[] = [
  {
    value: "2017",
    label: "Established",
    detail: "Founded in Bengaluru in December 2017.",
    icon: "calendar",
  },
  {
    value: "Karnataka",
    label: "Operations",
    detail: "Operations across Karnataka, including Bengaluru and Hubballi-Dharwad.",
    icon: "map",
  },
  {
    value: "End-to-end",
    label: "Recruitment and deployment",
    detail: "From sourcing and screening to deployment and support.",
    icon: "workforce",
  },
  {
    value: "ISO",
    label: "Certification history",
    detail: "Certified to ISO 9001:2015 and ISO 45001:2018.",
    icon: "badge",
  },
];

export const whyChoose: { title: string; description: string; icon: IconName }[] = [
  {
    title: "Industry experience",
    description:
      "Operating since 2017, with engagements across government and public-sector organisations.",
    icon: "briefcase",
  },
  {
    title: "Quality-focused screening",
    description:
      "Candidates are assessed for qualifications and suitability before they reach your site.",
    icon: "search",
  },
  {
    title: "Reliable manpower deployment",
    description:
      "Personnel deployed to the roles and locations you specify, when you need them.",
    icon: "workforce",
  },
  {
    title: "Client-oriented approach",
    description:
      "Every engagement is shaped around the client's requirement, not a fixed package.",
    icon: "target",
  },
  {
    title: "Operational support",
    description:
      "A single point of contact for deployed staff and supplies, after deployment as well as before.",
    icon: "support",
  },
  {
    title: "Karnataka‑wide capability",
    description:
      "Experience deploying teams in Bengaluru and other parts of the state.",
    icon: "map",
  },
];
