import { Reveal } from "./Reveal";
import { Sparkle } from "@/components/decor/Shapes";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  accent?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, lead, align = "left", accent = "#FF8066", id }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p
        className={`inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-ink-soft uppercase shadow-soft`}
      >
        <Sparkle className="h-3 w-3" color={accent} />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-3 font-display text-[1.7rem] leading-[1.12] font-bold text-balance text-ink sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      {lead && <p className="mt-3 text-base leading-relaxed text-pretty text-ink-soft sm:text-lg">{lead}</p>}
    </Reveal>
  );
}
