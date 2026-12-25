"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { site, type Site } from "@/content/site";
import { siteId } from "@/content/site.id";

type Lang = "en" | "id";
type Theme = "light" | "dark";

// Language lives in localStorage and theme on <html class="dark"> (set before paint by lib/theme-script.ts).
// useSyncExternalStore reads both: the server and first client render use EN/light, then the saved values swap in.
// shortcut: that swap is a brief flash for ID visitors; a cookie read on the server would remove it.
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => void listeners.delete(cb);
};
const emit = () => listeners.forEach((cb) => cb());

const save = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};

let langOverride: Lang | undefined; // keeps the choice for this visit when storage is blocked
const getLang = (): Lang => {
  if (langOverride) return langOverride;
  try {
    return localStorage.getItem("lang") === "id" ? "id" : "en";
  } catch {
    return "en";
  }
};
const getTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const setLang = (l: Lang) => {
  langOverride = l;
  save("lang", l);
  emit();
};

const toggleTheme = () => {
  const next: Theme = getTheme() === "dark" ? "light" : "dark";
  document.documentElement.classList.toggle("dark", next === "dark");
  save("theme", next);
  emit();
};

const Ctx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
}>({ lang: "en", setLang, theme: "light", toggleTheme });

export function Prefs({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getLang, () => "en" as Lang);
  const theme = useSyncExternalStore(
    subscribe,
    getTheme,
    () => "light" as Theme,
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return <Ctx value={{ lang, setLang, theme, toggleTheme }}>{children}</Ctx>;
}

export const usePrefs = () => useContext(Ctx);

export function useSite(): Site {
  return usePrefs().lang === "id" ? siteId : site;
}
