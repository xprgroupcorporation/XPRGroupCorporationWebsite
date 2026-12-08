import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

export const YouTubeIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="5" width="19" height="14" rx="4" />
    <path d="M10 9.2 15.2 12 10 14.8Z" fill="currentColor" />
  </svg>
);

export const InstagramIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
  </svg>
);

export const MedalIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="14.5" r="6" />
    <path d="M8.5 9.2 6 3h4l2 4.2M15.5 9.2 18 3h-4l-2 4.2" />
    <path d="m12 12 .9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3Z" fill="currentColor" stroke="none" />
  </svg>
);

export const CodeIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
  </svg>
);

export const ControllerIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 7h10a4.5 4.5 0 0 1 4.4 5.3l-.8 4A2.5 2.5 0 0 1 16 17.6L14.8 16H9.2L8 17.6a2.5 2.5 0 0 1-4.6-1.3l-.8-4A4.5 4.5 0 0 1 7 7Z" />
    <path d="M8 10v3M6.5 11.5h3" />
    <circle cx="15.5" cy="10.5" r="0.8" fill="currentColor" />
    <circle cx="17.5" cy="12.5" r="0.8" fill="currentColor" />
  </svg>
);

export const HeartIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 20s-7.5-4.6-9-9.3C2 7.6 4 4.5 7.2 4.5c2 0 3.6 1.1 4.8 3 1.2-1.9 2.8-3 4.8-3C20 4.5 22 7.6 21 10.7 19.5 15.4 12 20 12 20Z" />
  </svg>
);

export const ChatIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 17h-8l-5 4v-4H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 5Z" />
    <path d="M8 10h8M8 13h5" />
  </svg>
);

export const LockIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    <path d="M12 14.5v2.5" />
  </svg>
);

export const ArrowIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
