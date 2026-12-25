"use client";

import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { useSite } from "@/components/prefs";
import { SiteLink } from "@/components/site-link";

type Row = { label: string; value?: string; href?: string; link?: boolean };

const bare = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function Contact() {
  const { contact, links, about, availability, ui } = useSite();
  const mail = links.email && `mailto:${links.email}`;
  const meta = (key: string) => about.meta.find((m) => m.key === key)?.value;

  const reach: Row[] = [
    { label: "Email", value: contact.emailLabel, href: mail, link: true },
    {
      label: "GitHub",
      value: bare(links.github),
      href: links.github,
      link: true,
    },
    {
      label: "LinkedIn",
      value: bare(links.linkedin),
      href: links.linkedin,
      link: true,
    },
    {
      label: ui.contactRows.resume,
      value: ui.cvPdf,
      href: links.cv,
      link: true,
    },
  ];
  const details: Row[] = [
    { label: ui.contactRows.location, value: meta("location") },
    { label: ui.contactRows.timezone, value: contact.timezone },
    { label: ui.contactRows.available, value: meta("available") },
    { label: ui.contactRows.languages, value: meta("languages") },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-dark py-16 text-paper sm:py-24"
    >
      <div className="wrap grid gap-12 lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-16">
        <Reveal className="on-dark min-w-0">
          <SectionHeading
            n={5}
            label={ui.sections.contact}
            id="contact-title"
            dark
          >
            {contact.title}
          </SectionHeading>
          <p className="mt-5 max-w-[40ch] text-on-dark">{contact.intro}</p>
          <SiteLink
            href={mail}
            variant="neutral"
            size="lg"
            className="mt-8 w-full bg-yellow shadow-[4px_4px_0_var(--color-paper)]! hover:shadow-none! sm:w-auto"
          >
            {ui.emailMe}
          </SiteLink>
          {availability.open && (
            <p className="mt-6 flex items-center gap-2 font-mono text-xs text-on-dark">
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-full border border-paper bg-paper"
              />
              {availability.text}
            </p>
          )}
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <dl className="rounded-lg border-[1.5px] border-ink bg-paper px-5 py-2 text-ink shadow-yellow sm:px-6">
            {[...reach, ...details].map((row, i) => (
              <div
                key={row.label}
                className={
                  "grid gap-1 border-ink/15 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4 " +
                  (i < reach.length + details.length - 1 ? "border-b " : "") +
                  (i === reach.length ? "border-t-2 border-t-ink " : "")
                }
              >
                <dt className="font-mono text-xs uppercase tracking-wider text-ink-mute">
                  {row.label}
                </dt>
                <dd className="min-w-0 break-words font-bold">
                  {row.link ? (
                    <SiteLink href={row.href}>{row.value}</SiteLink>
                  ) : (
                    <span className="font-medium">{row.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
