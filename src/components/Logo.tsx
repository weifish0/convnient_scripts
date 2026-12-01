import { useId } from "react";
import { cn } from "@/lib/utils";

/** Brand mark. Keep in sync with src/app/icon.svg and scripts/brand/logo.svg. */
export function Logo({ className }: { className?: string }) {
  const id = useId();
  const bg = `${id}-bg`;
  const shine = `${id}-shine`;

  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Convenient Scripts logo"
      className={cn("h-8 w-8", className)}
    >
      <defs>
        <linearGradient id={bg} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6366F1" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id={shine} x1="32" y1="2" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${bg})`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${shine})`} />
      <path
        d="M17 21.5 29 32 17 42.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="33" y="39.5" width="15" height="6" rx="3" fill="#FFFFFF" />
      <path
        d="M46 10.5c.7 3.7 2.3 5.3 6 6-3.7.7-5.3 2.3-6 6-.7-3.7-2.3-5.3-6-6 3.7-.7 5.3-2.3 6-6Z"
        fill="#FCD34D"
      />
    </svg>
  );
}
