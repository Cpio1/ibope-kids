import { Star } from "@/components/decor/Shapes";

/**
 * Текстовый логотип iBópe: «ı» без точки + звёздочка вместо точки,
 * каждая буква — цвет фирменной палитры. Буква «ó» сохраняется.
 */
export function Logo({ size = "md", light = false }: { size?: "sm" | "md" | "lg"; light?: boolean }) {
  const cls = { sm: "text-[1.6rem]", md: "text-[1.85rem] lg:text-[2.05rem]", lg: "text-5xl" }[size];
  const ink = light ? "#FFF8EF" : "#253238";
  return (
    <span className={`relative inline-flex items-baseline font-display leading-none font-extrabold tracking-tight ${cls}`}>
      <span className="sr-only">iBópe</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        <span className="relative" style={{ color: "#65CDB1" }}>
          ı
          <Star className="logo-star absolute -top-[0.08em] left-1/2 h-[0.42em] w-[0.42em] -translate-x-1/2" color="#FFD66B" />
        </span>
        <span style={{ color: "#FF8066" }}>B</span>
        <span style={{ color: ink }}>ó</span>
        <span style={{ color: ink }}>p</span>
        <span style={{ color: "#FF8066" }}>e</span>
      </span>
    </span>
  );
}
