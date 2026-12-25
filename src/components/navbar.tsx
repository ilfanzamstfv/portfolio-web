"use client";

import { useEffect, useRef, useState } from "react";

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
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({ trackContentSize: true });

  // Escape closes the menu and returns focus to the button that opened it.
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  const bar =
    "absolute h-0.5 w-4 rounded-full bg-current transition-all duration-200 motion-reduce:transition-none";
  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-surface">
      {/* Three-column grid on sm+ keeps the menu centred on the page, not between logo and controls. */}
      <div className="wrap flex h-14 items-center justify-between gap-2 sm:grid sm:gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="flex items-center gap-2 font-bold">
          <Logo small className="size-7" />
          {site.name}
        </a>
        {/* Phones: full-screen panel under the header, opened by the burger. */}
        <nav
          id="site-menu"
          aria-label={site.ui.navLabel}
          className={cn(
            "fixed inset-x-0 top-14 bottom-0 overflow-y-auto bg-paper px-6 pt-2 sm:static sm:block sm:overflow-visible sm:bg-transparent sm:p-0",
            open ? "block" : "hidden",
          )}
        >
          <ul className="flex flex-col font-mono text-lg sm:flex-row sm:gap-6 sm:text-xs">
            {site.nav.map((l) => (
              <li key={l.href} className="border-b border-ink/15 sm:border-0">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 hover:underline underline-offset-4 sm:py-3"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Controls />
        <button
          ref={burger}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? site.ui.closeMenu : site.ui.openMenu}
          onClick={() => setOpen((o) => !o)}
          className="relative grid size-9 shrink-0 place-items-center rounded-full border border-ink/25 sm:hidden"
        >
          <span
            aria-hidden
            className={cn(bar, open ? "rotate-45" : "-translate-y-1.5")}
          />
          <span aria-hidden className={cn(bar, open && "opacity-0")} />
          <span
            aria-hidden
            className={cn(bar, open ? "-rotate-45" : "translate-y-1.5")}
          />
        </button>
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
