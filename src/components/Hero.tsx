"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/lib/data";
import { useLang } from "@/lib/i18n";

const cubes = [
  { size: 150, top: "12%", left: "18%", rx: -18, ry: 32, delay: "0s", depth: 0.6, spin: 46 },
  { size: 220, top: "28%", left: "50%", rx: -24, ry: -38, delay: "-4s", depth: 1, spin: 60 },
  { size: 120, top: "62%", left: "36%", rx: 20, ry: 45, delay: "-8s", depth: 0.8, spin: 38 },
  { size: 80, top: "60%", left: "74%", rx: -30, ry: 20, delay: "-2s", depth: 0.45, spin: 30 },
  { size: 54, top: "20%", left: "78%", rx: 10, ry: -20, delay: "-6s", depth: 0.3, spin: 26 },
];

function Letters({ text, start }: { text: string; start: number }) {
  return (
    <>
      {[...text].map((ch, i) => (
        <span
          key={i}
          className="letter inline-block"
          style={{ animationDelay: `${start + i * 55}ms` }}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </>
  );
}

export function Hero() {
  const scene = useRef<HTMLDivElement>(null);
  const { lang, t } = useLang();

  // Las piezas se mueven siguiendo al mouse y se alejan al hacer scroll.
  useEffect(() => {
    const el = scene.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
        el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    const onScroll = () => {
      const p = Math.min(window.scrollY / window.innerHeight, 1);
      el.style.setProperty("--sp", p.toFixed(3));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");

  return (
    <section id="home" className="relative flex min-h-svh items-center justify-center overflow-hidden">
      <div
        ref={scene}
        className="scene pointer-events-none absolute inset-0 mx-auto max-w-6xl"
        style={{
          transform: "translateY(calc(var(--sp,0) * 120px)) scale(calc(1 - var(--sp,0) * 0.08))",
          opacity: "calc(1 - var(--sp,0) * 0.9)",
        }}
        aria-hidden
      >
        <div
          className="absolute left-[60%] top-[15%] transition-transform duration-1000 ease-out"
          style={{ transform: "translate(calc(var(--mx,0)*-70px), calc(var(--my,0)*-50px))" }}
        >
          <div className="orb h-16 w-16 rounded-full" />
        </div>
        {cubes.map((c, i) => (
          <div
            key={i}
            className="absolute transition-transform duration-1000 ease-out"
            style={{
              top: c.top,
              left: c.left,
              width: c.size,
              height: c.size,
              transform: `translate(calc(var(--mx,0)*${c.depth * 70}px), calc(var(--my,0)*${c.depth * 70}px))`,
            }}
          >
            <div className="float h-full w-full" style={{ animationDelay: c.delay }}>
              <div className="tilt h-full w-full" style={{ transform: `rotateX(${c.rx}deg) rotateY(${c.ry}deg)` }}>
              <div
                className="cube h-full w-full"
                style={
                  {
                    "--h": `${c.size / 2}px`,
                    animationDuration: `${c.spin}s`,
                    animationDelay: c.delay,
                  } as React.CSSProperties
                }
              >
                <span className="f1" />
                <span className="f2" />
                <span className="f3" />
                <span className="f4" />
                <span className="f5" />
                <span className="f6" />
              </div>
              </div>
            </div>
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative z-10 px-6 text-center">
        <h1 className="text-[clamp(3.2rem,12vw,8.5rem)] font-semibold uppercase leading-[0.95] tracking-wide text-white drop-shadow-[0_8px_40px_rgba(0,0,0,0.6)]">
          <Letters text={first} start={250} />
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> </span>
          <Letters text={last} start={250 + first.length * 55} />
        </h1>
        <p
          className="fade-up mt-8 font-mono text-[clamp(0.8rem,2vw,1.15rem)] font-medium uppercase tracking-[0.2em] text-white"
          style={{ animationDelay: "1100ms" }}
        >
          {profile.role[lang]}
        </p>
        <div className="fade-up mt-12 flex flex-wrap justify-center gap-4 font-mono text-sm" style={{ animationDelay: "1300ms" }}>
          <a href="#work" className="btn-shine rounded-md bg-cyan px-6 py-3 font-medium text-ink transition hover:bg-white">
            {t.seeWork}
          </a>
          <a
            href="#contact"
            className="rounded-md border border-white/20 px-6 py-3 text-white transition hover:border-cyan hover:text-cyan"
          >
            {t.contactMe}
          </a>
          <a
            href={profile.cv}
            download
            className="rounded-md border border-white/20 px-6 py-3 text-white transition hover:border-cyan hover:text-cyan"
          >
            {t.downloadCv} ↓
          </a>
        </div>
      </div>

      {/* Botón de scroll: texto que gira alrededor de una flecha */}
      <a
        href="#skills"
        className="fade-up group absolute bottom-6 left-1/2 -translate-x-1/2"
        style={{ animationDelay: "1600ms" }}
        aria-label={t.scrollLabel}
      >
        <span className="relative grid h-24 w-24 place-items-center">
          <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <path id="scroll-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-white/55 font-mono text-[9px] uppercase transition-colors duration-300 group-hover:fill-cyan">
              <textPath href="#scroll-circle" textLength="236" lengthAdjust="spacing">
                {t.scrollRing}
              </textPath>
            </text>
          </svg>
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:border-cyan group-hover:bg-cyan">
            <svg
              viewBox="0 0 24 24"
              className="scroll-arrow h-5 w-5 fill-none stroke-white transition-colors group-hover:stroke-ink"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </span>
        </span>
      </a>
    </section>
  );
}
