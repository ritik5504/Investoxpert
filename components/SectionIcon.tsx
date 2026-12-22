import type { ReactNode } from "react";

type IconName =
  | "verified"
  | "compass"
  | "chart"
  | "support"
  | "home"
  | "people"
  | "pin"
  | "bank"
  | "key"
  | "target"
  | "star";

const icons: Record<IconName, ReactNode> = {
  verified: <><path d="M24 4 39 10v11c0 10-6 17-15 22C15 38 9 31 9 21V10l15-6Z" /><path d="m17 24 5 5 10-11" /></>,
  compass: <><circle cx="24" cy="24" r="18" /><path d="m31 17-4 10-10 4 4-10 10-4Z" /></>,
  chart: <><path d="M8 40h32" /><path d="M13 35V25h7v10M22 35V15h7v20M31 35V8h7v27" /></>,
  support: <><path d="M24 39S8 30 8 19a9 9 0 0 1 16-6 9 9 0 0 1 16 6c0 11-16 20-16 20Z" /><path d="M17 24h4l3-5 4 10 3-5h3" /></>,
  home: <><path d="m6 22 18-15 18 15" /><path d="M11 20v21h26V20M20 41V28h8v13" /></>,
  people: <><circle cx="18" cy="17" r="6" /><circle cx="33" cy="19" r="5" /><path d="M6 39v-3a12 12 0 0 1 24 0v3H6ZM30 29a10 10 0 0 1 12 10" /></>,
  pin: <><path d="M38 20c0 10-14 23-14 23S10 30 10 20a14 14 0 1 1 28 0Z" /><circle cx="24" cy="20" r="5" /></>,
  bank: <><path d="m5 17 19-11 19 11H5ZM9 39h30M6 44h36M13 20v17M22 20v17M31 20v17M40 20v17" /></>,
  key: <><circle cx="17" cy="27" r="10" /><path d="m25 20 17-13M34 13l5 5M29 18l5 5" /></>,
  target: <><circle cx="22" cy="26" r="17" /><circle cx="22" cy="26" r="10" /><circle cx="22" cy="26" r="3" /><path d="m24 24 16-16M33 8h7v7" /></>,
  star: <><path d="m24 5 6 12 13 2-9 9 2 14-12-7-12 7 2-14-9-9 13-2 6-12Z" /></>,
};

export default function SectionIcon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
