import type { SVGProps } from "react";

/* 24×24 stroke icons drawn for this site. Stroke colour follows `currentColor`. */
const paths = {
  workforce: (
    <>
      <circle cx="12" cy="7" r="3" />
      <circle cx="5" cy="9.5" r="2.2" />
      <circle cx="19" cy="9.5" r="2.2" />
      <path d="M6.5 20v-1.5A5.5 5.5 0 0 1 12 13a5.5 5.5 0 0 1 5.5 5.5V20" />
      <path d="M1.5 19v-.8A3.6 3.6 0 0 1 5 14.6c.7 0 1.3.2 1.9.5M22.5 19v-.8a3.6 3.6 0 0 0-3.5-3.6c-.7 0-1.3.2-1.9.5" />
    </>
  ),
  recruit: (
    <>
      <circle cx="10" cy="8" r="3.5" />
      <path d="M3.5 20v-1A6.5 6.5 0 0 1 10 12.5c1.2 0 2.3.3 3.3.9" />
      <path d="m15 18 2 2 4.5-4.5" />
    </>
  ),
  hr: (
    <>
      <rect x="5" y="3.5" width="14" height="17.5" rx="1.5" />
      <path d="M9 3.5V2.5h6v1" />
      <circle cx="12" cy="10" r="2.3" />
      <path d="M8.5 16.5a3.5 3.5 0 0 1 7 0" />
    </>
  ),
  devices: (
    <>
      <rect x="2.5" y="4" width="15" height="10.5" rx="1" />
      <path d="M7 18.5h6M10 14.5v4" />
      <rect x="15.5" y="9" width="6" height="11" rx="1" />
      <path d="M18.5 17.5h.01" />
    </>
  ),
  infrastructure: (
    <>
      <path d="M12 2.5v4M12 6.5 7 21.5M12 6.5l5 15M8.6 16.5h6.8M10.3 11.5h3.4" />
      <path d="M8 3.5h8" />
      <circle cx="12" cy="2.5" r=".5" />
    </>
  ),
  commercial: (
    <>
      <path d="M3 9.5 4.5 4h15L21 9.5" />
      <path d="M3 9.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M4.5 12.5V20.5h15v-8" />
      <path d="M10 20.5v-5h4v5" />
    </>
  ),
  civic: (
    <>
      <path d="M3 9.5 12 4l9 5.5" />
      <path d="M4.5 9.5h15M5.5 10v8M9.5 10v8M14.5 10v8M18.5 10v8M3 20.5h18" />
    </>
  ),
  engineering: (
    <>
      <path d="M4.5 15.5a7.5 7.5 0 0 1 15 0" />
      <path d="M3 15.5h18v2.5H3z" />
      <path d="M10 8.3V6h4v2.3" />
      <path d="M12 6v3.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.8 4.5 5.5v6c0 4.7 3.2 8.4 7.5 9.7 4.3-1.3 7.5-5 7.5-9.7v-6z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  badge: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 13.8-1.5 7.7 5-2.7 5 2.7-1.5-7.7" />
      <path d="m9.6 9 1.6 1.6 3.2-3.2" />
    </>
  ),
  handshake: (
    <>
      <path d="m11 17 1.5 1.5a1.6 1.6 0 0 0 2.3-2.3" />
      <path d="m14 15.5 1.8 1.8a1.6 1.6 0 0 0 2.3-2.3l-3.6-3.6a2.3 2.3 0 0 0-3.2 0l-.8.8a1.6 1.6 0 0 1-2.3-2.3l2.6-2.6a4 4 0 0 1 4.4-.8l.5.2c.4.2.9.2 1.3.1L21 6" />
      <path d="M3 6.5 6.4 9.9 4 12.3 8.5 16.8a1.6 1.6 0 0 0 2.3 0" />
      <path d="m21 14-2.9 0M3 6.5l1.5-1.5" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  map: (
    <>
      <path d="M12 21s-6.5-6.1-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.9 12 21 12 21z" />
      <circle cx="12" cy="9.8" r="2.4" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="1.5" />
      <path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2M3 12.5h18" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  support: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="2.5" y="13.5" width="4" height="6" rx="1.2" />
      <rect x="17.5" y="13.5" width="4" height="6" rx="1.2" />
      <path d="M19.5 19.5c0 1.2-1.8 2-4.5 2h-1.5" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </>
  ),
  monitor: (
    <>
      <rect x="2.5" y="4" width="19" height="12.5" rx="1.2" />
      <path d="M8.5 20.5h7M12 16.5v4M6 8h6M6 11h9" />
    </>
  ),
  phone: (
    <path d="M5 3.5h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 6.5 6.5l1.4-2.3 4.6 1.8V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />
  ),
  mail: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="1.5" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6.1-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.9 12 21 12 21z" />
      <circle cx="12" cy="9.8" r="2.4" />
    </>
  ),
  arrowRight: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8.5 7H17v8.5" />,
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  chevronLeft: <path d="m15 5-7 7 7 7" />,
  chevronRight: <path d="m9 5 7 7-7 7" />,
  zoom: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5M10.5 7.5v6M7.5 10.5h6" />
    </>
  ),
  document: (
    <>
      <path d="M6 2.5h8.5L19 7v14.5H6z" />
      <path d="M14 2.5V7.5h5M9 12h7M9 15.5h7M9 19h4" />
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5h.01" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20.5 5.3 16.6A8.5 8.5 0 1 1 8.6 19.6z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.8-2-1-1 1a4 4 0 0 1-2.7-2.7l1-1-1-2z" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  name: IconName;
  size?: number;
  /** Provide a label only when the icon carries meaning on its own. */
  label?: string;
};

export function Icon({ name, size = 24, label, strokeWidth = 1.6, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
