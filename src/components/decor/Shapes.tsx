/* Небольшие декоративные SVG-элементы фирменного стиля iBópe. Все aria-hidden. */
type P = { className?: string; style?: React.CSSProperties };

export function Star({ className, style, color = "#FFD66B" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M12 1.8c.6 0 1 .4 1.2 1l1.9 5.1 5.4.3c1.2.1 1.6 1.5.7 2.2l-4.2 3.4 1.4 5.2c.3 1.1-.9 2-1.9 1.4L12 17.4l-4.5 3c-1 .7-2.2-.3-1.9-1.4l1.4-5.2-4.2-3.4c-.9-.7-.5-2.1.7-2.2l5.4-.3 1.9-5.1c.2-.6.6-1 1.2-1z"
        fill={color}
      />
    </svg>
  );
}

export function Sparkle({ className, style, color = "#FF8066" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0z" fill={color} />
    </svg>
  );
}

export function Cloud({ className, style }: P) {
  return (
    <svg viewBox="0 0 120 60" className={className} style={style} aria-hidden="true">
      <path
        d="M27 56C13 56 4 48 4 38s8-17 19-17c2-11 12-19 24-19 10 0 19 6 22 15 3-2 7-3 11-3 11 0 20 8 20 19v1c8 1 14 7 14 14 0 5-4 8-9 8z"
        fill="#fff"
      />
    </svg>
  );
}

export function Spiral({ className, style, color = "#65CDB1" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} fill="none" aria-hidden="true">
      <path
        d="M31 30c0-2-2-3-3.5-2.4-2.3.9-2.4 4.2-.6 5.7 2.8 2.4 7.2.9 8.4-2.4 1.7-4.4-1.4-9-5.8-9.9-6-1.2-11.3 3.4-11.8 9.3-.6 7.6 5.6 13.9 13 14 9.3.1 16.4-8 15.9-17.1C46 15.7 36.6 7.6 26 8.5"
        stroke={color}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Squiggle({ className, style, color = "#FF8066" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 120 24" className={className} style={style} fill="none" aria-hidden="true">
      <path d="M3 13c9-11 17-11 24 0s15 11 22 0 15-11 22 0 15 11 22 0 15-11 24 0" stroke={color} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function DashedArc({ className, style, color = "#253238" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 200 100" className={className} style={style} fill="none" aria-hidden="true">
      <path d="M4 96C20 30 90 4 196 18" stroke={color} strokeOpacity=".35" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
    </svg>
  );
}

export function Blob({ className, style, color = "#FFD66B", variant = 0 }: P & { color?: string; variant?: 0 | 1 | 2 }) {
  const d = [
    "M45 3c18-4 38 6 45 24s3 39-11 52-37 16-53 6S1 59 3 41 27 7 45 3z",
    "M52 6c17 3 34 17 36 35s-10 38-29 44-41-1-51-17S1 30 15 18 35 3 52 6z",
    "M38 4c16-3 36 2 46 16s8 34-3 48-31 22-48 16S3 66 2 48 22 7 38 4z",
  ][variant];
  return (
    <svg viewBox="0 0 92 92" className={className} style={style} aria-hidden="true">
      <path d={d} fill={color} />
    </svg>
  );
}

export function Dots({ className, style, color = "#253238" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 60 36" className={className} style={style} aria-hidden="true">
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => <circle key={`${r}${c}`} cx={6 + c * 12} cy={6 + r * 12} r="2.2" fill={color} fillOpacity=".18" />),
      )}
    </svg>
  );
}

/** Волнистый переход между секциями. fill — цвет СЛЕДУЮЩЕЙ секции. */
export function Wave({ fill, flip = false, className = "" }: { fill: string; flip?: boolean; className?: string }) {
  return (
    <div className={`pointer-events-none relative z-[1] -mb-px h-8 w-full overflow-hidden sm:h-12 lg:h-16 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`absolute inset-0 h-full w-full ${flip ? "-scale-x-100" : ""}`}>
        <path d="M0 48c120-26 240-34 360-20s240 40 360 34 240-42 360-46 240 22 360 28v36H0z" fill={fill} />
      </svg>
    </div>
  );
}
