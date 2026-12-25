"use client";

import { useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { useLoad } from "@/components/motion";
import { cn } from "@/lib/utils";

// The still image stays on touch screens, when motion is reduced, WebGL is missing or three.js fails to load.
export function Cat({ src, alt }: { src: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const reduce = useReducedMotion();
  const { loaded } = useLoad();

  useEffect(() => {
    const el = host.current;
    if (!el || reduce || !loaded) return;
    if (!matchMedia("(pointer: fine)").matches) return;
    let gone = false;
    let unmount: (() => void) | undefined;
    // three.js is large: fetch it after the loading screen, once the section is near.
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        try {
          const { mountCat } = await import("@/lib/cat-scene");
          if (!gone) unmount = mountCat(el, () => !gone && setLive(true));
        } catch {}
      },
      { rootMargin: "300px" },
    );
    near.observe(el);
    return () => {
      gone = true;
      near.disconnect();
      unmount?.();
      setLive(false);
    };
  }, [reduce, loaded]);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 384px, 90vw"
        className={cn(live && "opacity-0")}
      />
      <div
        ref={host}
        aria-hidden
        className={cn("absolute inset-0", !live && "opacity-0")}
      />
    </div>
  );
}
