import { cacheLife } from "next/cache";
import { isCurrentlyValid, type Certification } from "@/data/certifications";
import { Icon } from "@/components/ui/Icon";

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" });

/**
 * Shows "Valid until …" only for a verified, unexpired certificate.
 * Re-evaluated at most hourly so an expiry date takes effect without a rebuild.
 */
export async function CertificationStatus({ cert }: { cert: Certification }) {
  "use cache";
  cacheLife("hours");

  if (cert.validUntil && isCurrentlyValid(cert, new Date())) {
    return (
      <p className="flex items-center gap-2 text-sm font-semibold text-success">
        <Icon name="check" size={16} />
        Valid until {dateFormat.format(new Date(cert.validUntil))}
      </p>
    );
  }
  return (
    <p className="flex items-start gap-2 text-sm text-muted">
      <Icon name="document" size={16} className="mt-0.5 shrink-0" />
      Certificate copy and current validity available on request.
    </p>
  );
}
