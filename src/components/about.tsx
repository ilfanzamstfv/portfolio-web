"use client";

import { Cat } from "@/components/cat";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useSite } from "@/components/prefs";

export function About() {
  const site = useSite();
  const { about, ui } = site;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-surface border-b border-ink/15 py-16 sm:py-24"
    >
      <div className="wrap grid items-center gap-14 lg:grid-cols-[5fr_7fr]">
        <Cat src={about.photo} alt={`${ui.portrait} ${site.name}`} />
        <Reveal>
          <SectionHeading n={1} label={ui.sections.about} id="about-title">
            {about.title}
          </SectionHeading>
          <div className="mt-6 max-w-[56ch] space-y-4 text-ink-soft">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {about.meta.map((m) => (
              <div key={m.label}>
                <dt className="font-mono text-xs uppercase tracking-wider text-ink-mute">
                  {m.label}
                </dt>
                <dd className="mt-1 font-mono text-sm">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
