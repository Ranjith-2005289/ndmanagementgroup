import { highlights } from "@/data/company";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function Highlights() {
  return (
    <section aria-label="Company highlights" className="relative bg-surface py-16 sm:py-20">
      <Container>
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <li key={item.label} className="bg-white">
              <Reveal delay={index * 0.06} className="flex h-full flex-col p-7 lg:p-8">
                <Icon name={item.icon} size={26} className="text-blue-600" />
                <p className="mt-6 font-display text-[1.9rem] leading-none font-extrabold tracking-tight text-navy-900">
                  {item.value}
                </p>
                <p className="mt-2 font-display text-sm font-semibold tracking-wide text-accent-700 uppercase">
                  {item.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
