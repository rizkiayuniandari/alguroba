interface WaveDividerProps {
  position: "top" | "bottom";
  className?: string;
}

// Gelombang pemisah antar section. Warna mengikuti `text-*` (currentColor).
export default function WaveDivider({ position, className = "text-white" }: WaveDividerProps) {
  const d =
    position === "top"
      ? "M0,64 C240,16 480,16 720,56 C960,96 1200,96 1440,40 L1440,0 L0,0 Z"
      : "M0,56 C240,104 480,104 720,64 C960,24 1200,24 1440,80 L1440,120 L0,120 Z";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 h-12 w-full md:h-20 ${
        position === "top" ? "-top-px" : "-bottom-px"
      } ${className}`}
    >
      <path d={d} fill="currentColor" />
    </svg>
  );
}
