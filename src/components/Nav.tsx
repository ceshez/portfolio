"use client";

import { useEffect, useState } from "react";
import { nav, profile, type Lang } from "@/lib/data";
import { setLang, useLang } from "@/lib/i18n";

function Logo() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <a href="#home" className="whitespace-nowrap font-mono text-xl font-medium tracking-tight text-cyan">
      {first}
      <span className="text-white"> {rest.join(" ")}</span>
      <span className="blink text-violet">_</span>
    </a>
  );
}

/** Botón EN / ES. El inglés es el idioma principal. */
function LangToggle({ light = false }: { light?: boolean }) {
  const { lang, t } = useLang();

  // Mantiene el atributo lang de la página al día (lectores de pantalla, traductores).
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div
      role="group"
      aria-label={t.language}
      className={`relative flex rounded-full p-1 font-mono text-xs font-bold ${
        light ? "bg-black/[0.06]" : "border border-white/10 bg-white/[0.04]"
      }`}
    >
      <span
        className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full transition-transform duration-300 ease-out ${
          light ? "bg-ink" : "bg-cyan"
        } ${lang === "es" ? "translate-x-full" : ""}`}
        aria-hidden
      />
      {(["en", "es"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`relative z-10 w-10 rounded-full py-1.5 uppercase transition-colors duration-300 ${
            lang === l ? (light ? "text-white" : "text-ink") : light ? "text-ink/60 hover:text-ink" : "text-white/60 hover:text-white"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Nav() {
  const { lang, t } = useLang();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "border-b border-white/5 bg-ink/80 backdrop-blur-md" : ""
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <div className="flex min-w-0 items-center gap-4">
            <button
              onClick={() => setOpen(true)}
              aria-label={t.openMenu}
              aria-expanded={open}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/[0.04] transition hover:bg-white/10 lg:hidden"
            >
              <span className="flex w-4 flex-col gap-[5px]">
                <span className="h-[2px] w-full rounded bg-white" />
                <span className="h-[2px] w-full rounded bg-white" />
              </span>
            </button>
            <Logo />
          </div>

          <div className="flex items-center gap-8">
            <nav className="hidden lg:block" aria-label={t.menu}>
              <ul className="flex gap-7 font-mono text-[15px] font-medium">
                {nav.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`relative whitespace-nowrap transition-colors ${
                        active === item.id ? "text-cyan" : "text-white/80 hover:text-white"
                      }`}
                    >
                      <sup className="absolute -top-2 right-0 text-[9px] text-white/50">0{i + 1}</sup>
                      <span className="text-white/40">{"// "}</span>
                      {item.label[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="hidden shrink-0 lg:block">
              <LangToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Panel lateral (móvil y tablet) */}
      <div
        className={`fixed inset-0 z-[90] bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <aside
        className={`fixed inset-y-0 left-0 z-[95] flex w-[86%] max-w-sm flex-col bg-[#efefef] px-7 py-6 text-ink shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label={t.menu}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex items-center justify-between">
          <button
            onClick={() => setOpen(false)}
            aria-label={t.closeMenu}
            className="grid h-14 w-14 place-items-center rounded-full bg-black/[0.05] text-2xl transition hover:bg-black/10"
          >
            ✕
          </button>
          <LangToggle light />
        </div>
        <ul className="mt-8 space-y-6">
          {nav.map((item, i) => (
            <li
              key={item.id}
              className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
              style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
            >
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`text-lg font-semibold transition-colors ${
                  active === item.id ? "text-purple" : "text-ink hover:text-purple"
                }`}
              >
                {"// "}
                {item.label[lang]}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[15px] leading-relaxed text-ink/80">
          © 2026. {t.madeWith} {profile.name}.
          <br />
          {t.rights}
        </p>
      </aside>
    </>
  );
}
