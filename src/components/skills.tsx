import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import {
  siClaude,
  siCss,
  siFigma,
  siFramer,
  siGit,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siNotion,
  siReact,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

// Skills without an entry (Canva, Motion Dev, Codex aren't in simple-icons) render text-only.
const icons: Record<string, SimpleIcon> = {
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  Vue: siVuedotjs,
  "Node.js": siNodedotjs,
  Tailwind: siTailwindcss,
  Figma: siFigma,
  "Framer Motion": siFramer,
  Git: siGit,
  Claude: siClaude,
  Notion: siNotion,
};

const lum = (hex: string) => {
  const n = parseInt(hex, 16);
  return (
    (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  );
};

function Chip({
  name,
  main,
  className,
}: {
  name: string;
  main?: boolean;
  className?: string;
}) {
  const icon = icons[name];
  // Brand colour only where it stays visible on the chip; otherwise inherit the text colour.
  const brand = icon && (main ? lum(icon.hex) > 0.35 : lum(icon.hex) < 0.7);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-xs",
        main
          ? "border-ink bg-ink text-paper"
          : "border-ink/25 bg-white text-ink-soft",
        className,
      )}
    >
      {icon && (
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="size-3.5 shrink-0"
          fill={brand ? `#${icon.hex}` : "currentColor"}
        >
          <path d={icon.path} />
        </svg>
      )}
      {name}
    </span>
  );
}

// Content is doubled so translateX(-50%) loops seamlessly; pr matches gap for the seam.
function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
      <ul
        className={cn(
          "flex w-max shrink-0 animate-marquee gap-3 pr-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none",
          reverse && "[animation-direction:reverse]",
        )}
      >
        {[...items, ...items].map((s, i) => (
          <li key={i}>
            <Chip name={s} className="px-4 py-1.5 text-sm" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  const { skills } = site;
  const all = skills.groups.flatMap((g) => g.items);
  const half = Math.ceil(all.length / 2);
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="bg-white border-b border-ink/15 py-16 sm:py-24"
    >
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading n={2} label="skills" id="skills-title">
            {skills.title}
          </SectionHeading>
          <p className="mt-5 max-w-[40ch] text-ink-soft">{skills.learning}</p>
        </div>
        <div className="min-w-0">
          {/* Decorative overview; the grouped lists below carry the same names for assistive tech. */}
          <div
            aria-hidden
            className="group space-y-3 border-y border-ink/15 py-6"
          >
            <Row items={all.slice(0, half)} />
            <Row items={all.slice(half)} reverse />
          </div>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {skills.groups.map((g, i) => (
              <li key={g.name} className="mt-10 border-t border-ink/15 pt-6">
                <Reveal delay={(i % 2) * 0.06}>
                  <h3 className="text-2xl tracking-tight">{g.name}</h3>
                  <p className="mt-2 max-w-[48ch] text-sm text-ink-soft">
                    {g.blurb}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s}>
                        <Chip name={s} main={g.main.includes(s)} />
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
