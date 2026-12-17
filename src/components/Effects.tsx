"use client";

import { useEffect, useRef } from "react";

/** Barra de progreso de lectura + luz suave que sigue al mouse. */
export function Effects() {
  const bar = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      });
    };
    const onMove = (e: PointerEvent) => {
      if (glow.current) {
        glow.current.style.setProperty("--x", `${e.clientX}px`);
        glow.current.style.setProperty("--y", `${e.clientY}px`);
        glow.current.style.opacity = "1";
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div
        ref={bar}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-cyan via-violet to-amber"
        aria-hidden
      />
      <div
        ref={glow}
        className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-700 [background:radial-gradient(500px_circle_at_var(--x)_var(--y),rgba(100,225,242,0.06),transparent_60%)] max-md:hidden"
        aria-hidden
      />
      <div className="grain pointer-events-none fixed inset-0 z-[70]" aria-hidden />
    </>
  );
}
