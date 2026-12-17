"use client";

import Image from "next/image";
import { GenioPoster } from "@/components/GenioPoster";
import { Trophy } from "@/components/Trophy";
import { useCallback, useRef, useState } from "react";
import { ProjectModal } from "@/components/ProjectModal";
import { Reveal } from "@/components/Reveal";
import { categories, categoryLabel, projects, workIntro, zyphen, type Category, type Project } from "@/lib/data";
import { useLang } from "@/lib/i18n";

type Filter = "all" | Category;
const pad = (n: number) => String(n).padStart(2, "0");

export function Work() {
  const { lang, t } = useLang();
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const featured = projects.find((p) => p.id === "zyphen")!;

  const list = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));
  const counts: Record<Filter, number> = {
    all: projects.length,
    Web: 0,
    Blockchain: 0,
    AI: 0,
  };
  projects.forEach((p) => p.categories.forEach((c) => counts[c]++));

  return (
    <section id="work" className="relative scroll-mt-16 pb-28 pt-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* ---------- Intro + proyecto destacado ---------- */}
        <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <h2 className="text-[clamp(4rem,10vw,7.5rem)] font-semibold leading-[0.95] tracking-tight text-white">
              <span className="mask-title block">
                <span key={lang}>{t.myWork[0]}</span>
              </span>{" "}
              <span className="mask-title block">
                <span key={lang} style={{ transitionDelay: "120ms" }}>{t.myWork[1]}</span>
              </span>
            </h2>
            <p className="mt-8 max-w-md font-mono text-[15px] font-medium leading-relaxed text-white">{workIntro[lang]}</p>
          </Reveal>

          <Featured onOpen={() => setOpen(featured)} />
        </div>

        {/* ---------- Filtros ---------- */}
        <Reveal className="mb-10 mt-28 flex flex-wrap items-baseline gap-x-2 gap-y-3 text-[15px]">
          <span className="mr-3 text-white/60">{t.filterBy}</span>
          {(["all", ...categories] as Filter[]).map((f, i, arr) => (
            <span key={f} className="flex items-baseline">
              <button
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`relative font-medium transition-colors ${
                  filter === f ? "text-cyan" : "text-white/75 hover:text-white"
                }`}
              >
                {f === "all" ? t.all : categoryLabel[f][lang]}
                <sup className="ml-0.5 font-mono text-[10px] text-white/50">{pad(counts[f])}</sup>
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-cyan transition-all duration-300 ${
                    filter === f ? "w-full" : "w-0"
                  }`}
                />
              </button>
              {i < arr.length - 1 && <span className="mx-2 text-white/40">/</span>}
            </span>
          ))}
        </Reveal>

        {/* ---------- Cuadrícula ---------- */}
        <ul className="grid gap-8 md:grid-cols-2">
          {list.map((p, i) => (
            <li
              key={`${filter}-${p.id}`}
              className={`card-in ${p.wide && list.length > 1 ? "md:col-span-2" : ""}`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <ProjectCard project={p} onOpen={() => setOpen(p)} />
            </li>
          ))}
        </ul>
      </div>

      {open && <ProjectModal project={open} onClose={close} />}
    </section>
  );
}

function ProjectCard({ project: p, onOpen }: { project: Project; onOpen: () => void }) {
  const { lang, t } = useLang();
  const scrolls = p.image.scroll;
  return (
    <button
      onClick={onOpen}
      className="group block w-full overflow-hidden rounded-sm bg-ink-2 text-left outline-none ring-cyan/60 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] focus-visible:ring-2"
    >
      <div className={`relative overflow-hidden ${p.wide ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[16/10]"}`}>
        {p.id === "genio" ? (
          <GenioPoster />
        ) : (
          <Image
            src={p.image.src}
            alt={p.name}
            width={p.image.w}
            height={p.image.h}
            sizes={p.wide ? "(min-width: 768px) 1100px, 100vw" : "(min-width: 768px) 560px, 100vw"}
            className={`absolute inset-0 h-full w-full object-cover ${
              scrolls
                ? "object-[50%_0%] transition-[object-position] duration-[1200ms] ease-linear group-hover:object-[50%_100%] group-hover:duration-[20000ms]"
                : "object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            }`}
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {p.award && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/75 px-3 py-1 font-mono text-[11px] text-amber backdrop-blur">
            <Trophy className="h-3.5 w-3.5" />
            {p.award[lang]}
          </span>
        )}
        {p.status && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-1 font-mono text-[11px] text-amber backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
            {p.status[lang]}
          </span>
        )}
        {scrolls && (
          <span className="absolute bottom-4 right-4 rounded-full bg-black/70 max-md:hidden px-3 py-1 font-mono text-[11px] text-white/70 backdrop-blur transition-opacity duration-300 group-hover:opacity-0">
            {t.hover}
          </span>
        )}
      </div>
      <div className="px-6 py-5 sm:px-7">
        <h3 className="text-xl font-semibold text-white">{p.name}</h3>
        <div className="relative mt-1 h-6 overflow-hidden text-[15px] font-medium">
          <span className="block text-white/55 transition-transform duration-300 group-hover:-translate-y-full">
            {p.kind[lang]}
          </span>
          <span className="absolute inset-x-0 top-full flex items-center gap-3 text-white transition-transform duration-300 group-hover:-translate-y-full">
            {t.viewProject}
            <span className="h-px w-0 bg-white transition-all delay-150 duration-500 group-hover:w-10" />
          </span>
        </div>
      </div>
    </button>
  );
}

function Featured({ onOpen }: { onOpen: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const { lang, t } = useLang();

  const onMove = (e: React.PointerEvent) => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const onLeave = () => {
    box.current?.style.setProperty("--tx", "0");
    box.current?.style.setProperty("--ty", "0");
  };

  return (
    <Reveal delay={150}>
      <div ref={box} onPointerMove={onMove} onPointerLeave={onLeave} className="relative [perspective:1600px]">
        {/* Pantalla inclinada */}
        <button
          onClick={onOpen}
          aria-label={t.openZyphen}
          className="group relative block w-full transition-transform duration-700 ease-out [transform-style:preserve-3d] hover:[--lift:1]"
          style={{
            transform:
              "rotateY(calc(-18deg + var(--tx,0) * 14deg)) rotateX(calc(8deg - var(--ty,0) * 10deg)) rotateZ(2deg)",
          }}
        >
          <div className="overflow-hidden rounded-xl border-[6px] border-[#2a2930] bg-black shadow-[30px_40px_80px_-20px_rgba(0,0,0,0.85),0_0_120px_-30px_rgba(139,61,255,0.45)]">
            <Image
              src={zyphen.cover.src}
              alt={t.zyphenAlt}
              width={zyphen.cover.w}
              height={zyphen.cover.h}
              sizes="(min-width: 1024px) 620px, 100vw"
              className="w-full transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          {/* Teléfono delante */}
          <div
            className="absolute -bottom-10 -right-3 w-[26%] overflow-hidden rounded-[1.4rem] border-[5px] border-[#111] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.9)] sm:-right-6"
            style={{ transform: "translateZ(60px) rotateZ(-4deg)" }}
          >
            <Image src={zyphen.mobile.src} alt={t.zyphenMobileAlt} width={zyphen.mobile.w} height={zyphen.mobile.h} sizes="180px" />
          </div>
        </button>

        {/* Flecha dibujada + texto */}
        <div className="relative mt-16 flex items-end gap-4 sm:ml-[6%]">
          <Reveal className="draw hidden w-24 shrink-0 sm:block" delay={300}>
            <svg viewBox="0 0 120 110" className="h-auto w-full -translate-y-6 fill-none stroke-violet" strokeWidth={3} strokeLinecap="round" aria-hidden>
              <path d="M20 105 C 5 70, 25 40, 60 45 C 85 48, 95 30, 108 12" />
              <path d="M88 14 L 109 10 L 104 31" />
            </svg>
          </Reveal>
          <div>
            <p className="text-xl font-medium text-white">{t.featured}</p>
            <p className="mt-1 font-mono text-3xl font-bold text-white">Zyphen</p>
            <p className="mt-2 max-w-xs text-sm">{zyphen.tagline[lang]}</p>
            <button
              onClick={onOpen}
              className="btn-shine mt-5 rounded-sm bg-purple px-5 py-2.5 font-mono text-sm font-medium text-white transition hover:bg-violet"
            >
              {t.viewProject}
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
