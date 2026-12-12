import { certifications } from "@/data/certifications";
import { Icon } from "@/components/ui/Icon";
import { Gallery } from "@/components/ui/Gallery";
import { Reveal } from "@/components/ui/Reveal";
import { CertificationStatus } from "./CertificationStatus";

/** Certificate cards. Shows extra details (issuer, scope, image) only when verified data is recorded. */
export function CertificationList({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {certifications.map((cert, index) => (
        <li key={cert.id}>
          <Reveal delay={index * 0.08} className="card relative flex h-full flex-col overflow-hidden p-7 lg:p-9">
            <span aria-hidden className="absolute top-0 left-0 h-full w-1 bg-linear-to-b from-blue-600 to-accent-500" />
            <div className="flex items-start gap-5">
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-blue-600">
                <Icon name="badge" size={28} />
              </span>
              <div>
                <p className="font-display text-sm font-bold tracking-wide text-accent-700">{cert.standard}</p>
                <h3 className="mt-1 text-h3">{cert.name}</h3>
              </div>
            </div>
            <p className="mt-6 flex-1 text-[0.95rem] leading-relaxed text-muted">{cert.scopeSummary}</p>
            {detailed && (cert.issuer || cert.certificateScope) && (
              <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
                {cert.issuer && (
                  <div>
                    <dt className="font-semibold text-navy-900">Certification body</dt>
                    <dd className="text-muted">{cert.issuer}</dd>
                  </div>
                )}
                {cert.certificateScope && (
                  <div>
                    <dt className="font-semibold text-navy-900">Certified scope</dt>
                    <dd className="text-muted">{cert.certificateScope}</dd>
                  </div>
                )}
              </dl>
            )}
            {detailed && cert.image && (
              <div className="mt-6">
                <Gallery images={[cert.image]} label={`${cert.standard} certificate`} columns="grid-cols-1" thumbClassName="aspect-[3/4] max-w-56" />
              </div>
            )}
            <div className="mt-6 border-t border-line pt-5">
              <CertificationStatus cert={cert} />
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
