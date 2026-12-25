"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], label, summary, select";

// Dot tracks the pointer exactly; ring trails on a spring. White + difference = auto-inverted on any background.
export function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const spring = { stiffness: 500, damping: 40, mass: 0.6 };
  const rx = useSpring(x, reduce ? { duration: 0 } : spring);
  const ry = useSpring(y, reduce ? { duration: 0 } : spring);

  useEffect(() => {
    // Touch and pen-only devices keep the native behaviour.
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) =>
      setHover(!!(e.target as Element).closest?.(INTERACTIVE));
    const leave = () => setVisible(false);
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    root.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      root.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const base =
    "pointer-events-none fixed top-0 left-0 z-[9999] rounded-full mix-blend-difference";

  return (
    <>
      <motion.div
        aria-hidden
        className={`${base} size-10 -mt-5 -ml-5 border-[1.5px] border-white`}
        style={{ x: rx, y: ry }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: down ? 0.85 : hover ? 1.6 : 1,
          backgroundColor: hover ? "#fff" : "rgba(255,255,255,0)",
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        aria-hidden
        className={`${base} size-2 -mt-1 -ml-1 bg-white`}
        style={{ x, y }}
        animate={{ opacity: visible && !hover ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
