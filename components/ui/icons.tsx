import type { SVGProps } from "react";

/** Steering wheel (not in lucide) — same stroke style as lucide icons. */
export function SteeringWheel(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M2.5 10.5 9.6 11.4" />
      <path d="m21.5 10.5-7.1.9" />
      <path d="M12 14.5V22" />
    </svg>
  );
}
