import { formattedAddress, siteConfig } from "@/config/site";
import { Icon, type IconName } from "@/components/ui/Icon";

export function ContactDetails() {
  const { contact } = siteConfig;
  const items: { icon: IconName; label: string; value: React.ReactNode; href: string; external?: boolean; action: string }[] = [
    { icon: "phone", label: "Call us", value: contact.phoneDisplay, href: `tel:${contact.phoneE164}`, action: "Call now" },
    { icon: "mail", label: "Email us", value: contact.email, href: `mailto:${contact.email}`, action: "Send an email" },
    {
      icon: "pin",
      label: "Visit our office",
      value: formattedAddress.map((line) => <span key={line} className="block">{line}</span>),
      href: contact.mapsUrl,
      external: true,
      action: "Open in Google Maps",
    },
  ];
  if (contact.whatsappNumber) {
    items.push({ icon: "whatsapp", label: "WhatsApp", value: `+${contact.whatsappNumber}`, href: `https://wa.me/${contact.whatsappNumber}`, external: true, action: "Chat on WhatsApp" });
  }

  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="card card-interactive group flex gap-5 p-6"
          >
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
              <Icon name={item.icon} size={22} />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-xs font-bold tracking-[0.12em] text-muted uppercase">{item.label}</span>
              <span className="mt-1.5 block wrap-anywhere font-display text-[1.05rem] font-semibold text-navy-900 not-italic">
                {item.value}
              </span>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                {item.action}
                <Icon name={item.external ? "arrowUpRight" : "arrowRight"} size={14} />
                {item.external && <span className="sr-only">(opens in a new tab)</span>}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
