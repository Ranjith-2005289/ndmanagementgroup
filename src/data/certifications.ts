import type { ProjectImage } from "./projects";

export type Certification = {
  id: string;
  standard: string;
  name: string;
  scopeSummary: string;
  /**
   * Fill ONLY after checking the original certificate and the issuing body's
   * register. While `validUntil` is undefined the site never presents the
   * certificate as currently valid.
   */
  issuer?: string;
  certificateScope?: string;
  validUntil?: string; // ISO date, e.g. "2027-03-31"
  image?: ProjectImage;
};

export const certifications: Certification[] = [
  {
    id: "iso-9001",
    standard: "ISO 9001:2015",
    name: "Quality Management System",
    scopeSummary:
      "The international standard for quality management systems: consistent processes, customer focus and continual improvement.",
  },
  {
    id: "iso-45001",
    standard: "ISO 45001:2018",
    name: "Occupational Health and Safety Management System",
    scopeSummary:
      "The international standard for occupational health and safety management: identifying hazards and protecting the people at work.",
  },
];

/** True only when a verified expiry date is recorded and has not passed. */
export function isCurrentlyValid(cert: Certification, today: Date): boolean {
  if (!cert.validUntil) return false;
  return new Date(`${cert.validUntil}T23:59:59+05:30`) >= today;
}
