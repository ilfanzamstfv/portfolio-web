"use client";

import { useSite } from "@/components/prefs";

export function Footer() {
  const site = useSite();
  return (
    <footer className="bg-dark text-on-dark">
      <div className="wrap flex flex-col gap-2 border-t border-paper/15 py-6 font-mono text-xs sm:flex-row sm:justify-between">
        <p>{site.footer.left}</p>
        <p>{site.footer.right}</p>
      </div>
    </footer>
  );
}
