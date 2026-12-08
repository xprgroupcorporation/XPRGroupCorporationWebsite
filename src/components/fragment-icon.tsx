/** Glyph fragment: a small ring with crosshair marks and the X from the logo. */
export function FragmentIcon({
  active = false,
  className = "h-full w-full",
}: {
  active?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false" fill="none">
      <circle
        cx="20"
        cy="20"
        r="16"
        stroke={active ? "#d8bfff" : "#f0d58a"}
        strokeWidth="1.5"
        fill={active ? "rgba(216,191,255,0.12)" : "none"}
      />
      <path
        d="M20 1v7M20 32v7M1 20h7M32 20h7"
        stroke={active ? "#d8bfff" : "#f0d58a"}
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <path d="M14 14 26 26" stroke="#a85cff" strokeWidth="4" strokeLinecap="square" />
      <path d="M26 14 14 26" stroke={active ? "#d8bfff" : "#f4f0fa"} strokeWidth="4" strokeLinecap="square" />
    </svg>
  );
}
