import { cn } from "@/lib/utils";

/** Same mark as src/app/icon.svg. The slot slides along its slant when a parent `group` is hovered. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("size-9", className)} aria-hidden>
      {/* The outline keeps the dark tile visible on the dark theme */}
      <rect
        x="1"
        y="1"
        width="98"
        height="98"
        rx="21"
        fill="#0c1512"
        stroke="#b8f34a"
        strokeOpacity="0.3"
        strokeWidth="2"
      />
      <g transform="translate(50 50) scale(1.12) translate(-51 -50)">
        <path
          fill="#b8f34a"
          d="M34 24H50A26 26 0 0 1 50 76H34A8 8 0 0 1 26 68V32A8 8 0 0 1 34 24Z"
        />
        <path
          className="transition-transform duration-500 ease-out group-hover:-translate-y-[6px] group-hover:translate-x-[3px]"
          stroke="#0c1512"
          strokeWidth="11"
          strokeLinecap="round"
          d="M44 60 54 40"
        />
      </g>
    </svg>
  );
}
