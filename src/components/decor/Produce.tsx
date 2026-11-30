/* Рисованные иллюстрации фруктов и овощей для раздела «Питание». */
type P = { className?: string };

export const Apple = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M32 18c-6-5-20-4-22 10-2 12 6 28 15 29 3 0 4-2 7-2s4 2 7 2c9-1 17-17 15-29-2-14-16-15-22-10z" fill="#FF8066" />
    <path d="M32 18c0-5 1-9 4-12" stroke="#253238" strokeWidth="3" strokeLinecap="round" fill="none" />
    <path d="M35 12c5-5 12-4 14-2-3 5-9 6-14 2z" fill="#65CDB1" />
    <path d="M18 28c1-4 4-6 7-6" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);

export const Carrot = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M44 20 14 56c-2 2-6-1-4-4l26-38c3-4 11 2 8 6z" fill="#FF9F5A" />
    <path d="M26 34l5 3M21 42l4 2M33 26l4 3" stroke="#E8634A" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M42 16c-2-6 0-11 2-13 2 4 2 9 0 13M44 18c5-4 11-4 14-2-4 4-9 5-14 2M44 18c5 0 9 3 10 7-5 0-9-2-10-7" fill="#65CDB1" />
  </svg>
);

export const Broccoli = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M28 36h8l3 20c0 3-14 3-14 0z" fill="#9BD98A" />
    <circle cx="22" cy="28" r="11" fill="#3FAE91" />
    <circle cx="42" cy="28" r="11" fill="#3FAE91" />
    <circle cx="32" cy="18" r="12" fill="#65CDB1" />
    <circle cx="28" cy="15" r="2.4" fill="#fff" fillOpacity=".5" />
  </svg>
);

export const Banana = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M10 22c4 20 22 32 44 26 3-1 3-5 0-5-17 2-30-8-36-24-2-4-9-2-8 3z" fill="#FFD66B" />
    <path d="M14 26c6 13 18 20 34 20" stroke="#F2B830" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    <path d="M12 19l-2-6" stroke="#253238" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const Pear = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M32 12c-5 0-7 5-7 10s-11 10-11 21c0 9 8 15 18 15s18-6 18-15c0-11-11-16-11-21s-2-10-7-10z" fill="#B9E28C" />
    <path d="M32 12c0-4 1-6 3-8" stroke="#253238" strokeWidth="3" strokeLinecap="round" />
    <path d="M24 40c0-4 2-7 5-8" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);

export const Cucumber = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect x="6" y="24" width="52" height="16" rx="8" transform="rotate(-25 32 32)" fill="#3FAE91" />
    {[[20, 38], [30, 33], [40, 28], [26, 28], [37, 36]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.6" fill="#DCF5EE" />
    ))}
  </svg>
);

export const Cherry = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M36 8c-6 10-14 18-18 30M36 8c2 12 6 22 12 32" stroke="#3FAE91" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M36 8c6-4 14-3 16 0-5 4-11 4-16 0z" fill="#65CDB1" />
    <circle cx="18" cy="44" r="10" fill="#FF8066" />
    <circle cx="46" cy="46" r="10" fill="#E8634A" />
    <circle cx="15" cy="41" r="2.4" fill="#fff" fillOpacity=".6" />
  </svg>
);
