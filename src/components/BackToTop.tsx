"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

export function BackToTop() {
  const { t } = useLang();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href="#home"
      aria-label={t.backToTop}
      className={`fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-md border border-white/10 bg-ink-2 text-cyan transition-all duration-300 hover:border-cyan ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      ↑
    </a>
  );
}
