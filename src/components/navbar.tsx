"use client";

import { motion, useScroll } from "motion/react";

import { Logo } from "@/components/logo";
import { usePrefs, useSite } from "@/components/prefs";
import { cn } from "@/lib/utils";

export function SkipLink() {
  const { ui } = useSite();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
    >
      {ui.skip}
    </a>
  );
}

function Controls() {
  const { ui } = useSite();
  const { lang, setLang, theme, toggleTheme } = usePrefs();
  const dark = theme === "dark";
  return (
    <div className="flex items-center gap-2 justify-self-end font-mono text-xs">
      <div
        role="group"
        aria-label={ui.language}
        className="relative flex h-9 items-center rounded-full border border-ink/25 p-0.5"
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-0.5 left-0.5 w-8 rounded-full bg-ink transition-transform duration-200 motion-reduce:transition-none",
            lang === "id" && "translate-x-8",
          )}
        />
        {(["en", "id"] as const).map((l) => (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={lang === l}
            onClick={() => setLang(l)}
            className={cn(
              "relative h-full w-8 cursor-pointer rounded-full uppercase transition-colors duration-200 motion-reduce:transition-none",
              lang === l ? "text-paper" : "text-ink-soft hover:text-ink",
            )}
          >
            {l}
          </button>
        ))}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={dark}
        aria-label={ui.darkMode}
        onClick={toggleTheme}
        className="h-9 w-14 cursor-pointer rounded-full border border-ink/25 p-0.5 hover:border-ink"
      >
        <span className="grid size-7.5 place-items-center rounded-full bg-ink text-paper transition-transform duration-200 motion-reduce:transition-none dark:translate-x-5">
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {dark ? (
              <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
            ) : (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
              </>
            )}
          </svg>
        </span>
      </button>
    </div>
  );
}

export function Navbar() {
  const site = useSite();
  const { scrollYProgress } = useScroll({ trackContentSize: true });
  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-surface">
      {/* Three-column grid on sm+ keeps the menu centred on the page, not between logo and controls. */}
      <div className="wrap flex h-14 items-center justify-between gap-2 sm:grid sm:gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="flex items-center gap-2 font-bold">
          <Logo small className="size-7" />
          {site.name}
        </a>
        <nav aria-label={site.ui.navLabel}>
          <ul className="flex gap-6 font-mono text-xs">
            {site.nav.map((l) => (
              <li
                key={l.href}
                // Phones have no room for six links; keep Contact so the page stays reachable.
                className={
                  l.href === "#contact" ? undefined : "hidden sm:block"
                }
              >
                <a
                  href={l.href}
                  className="block py-3 hover:underline underline-offset-4"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Controls />
      </div>
      {/* Reading progress. */}
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 top-full h-[3px] origin-left bg-ink"
      />
    </header>
  );
}
