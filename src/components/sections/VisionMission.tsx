import { mission, vision } from "@/data/company";
import { Section } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

const items: { title: string; text: string; icon: IconName; dark: boolean }[] = [
  { title: "Our vision", text: vision, icon: "target", dark: true },
  { title: "Our mission", text: mission, icon: "handshake", dark: false },
];

export function VisionMission() {
  return (
    <Section labelledBy="vision-title" tone="white">
      <h2 id="vision-title" className="sr-only">
        Vision and mission
      </h2>
      <div className="grid gap-6 lg:grid-cols-2">
        {items.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 0.08}
            className={`relative overflow-hidden rounded-lg p-9 sm:p-12 ${
              item.dark ? "bg-navy-900 text-white" : "border border-line bg-surface"
            }`}
          >
            {item.dark && <div aria-hidden className="bg-grid-dark absolute inset-0" />}
            <div className="relative">
              <Icon name={item.icon} size={34} className={item.dark ? "text-accent-400" : "text-blue-600"} />
              <h3 className={`mt-7 font-display text-sm font-bold tracking-[0.14em] uppercase ${item.dark ? "text-accent-400!" : "text-accent-700!"}`}>
                {item.title}
              </h3>
              <p className={`mt-4 font-display text-[1.45rem] leading-snug font-semibold ${item.dark ? "text-white" : "text-navy-900"}`}>
                {item.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
