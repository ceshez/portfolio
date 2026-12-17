"use client";

import Image from "next/image";
import { Trophy } from "@/components/Trophy";
import { useEffect, useState } from "react";
import type { Project } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { lang, t } = useLang();
  const shots = project.shots ?? [{ ...project.image, label: { en: project.name, es: project.name } }];
  const [index, setIndex] = useState(0);
  const shot = shots[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % Math.max(shots.length, 1));
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + shots.length) % Math.max(shots.length, 1));
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, shots.length]);

  const tall = shot && shot.h / shot.w > 1.2;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal
      aria-label={project.name}
    >
      <div
        className="modal-in relative flex max-h-[94svh] w-full max-w-6xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-ink-2 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-md bg-black/60 px-3 py-1.5 font-mono text-xs text-white/80 backdrop-blur hover:text-cyan"
        >
          [ esc ]
        </button>

        {/* En el móvil la imagen y el texto se desplazan juntos; en escritorio van lado a lado */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain lg:flex-row lg:overflow-hidden">
        {/* Imagen */}
        <div className="relative shrink-0 bg-black lg:min-h-0 lg:min-w-0 lg:flex-1 lg:shrink">
          <div className={`h-[42svh] overflow-y-auto sm:h-[50svh] lg:h-full lg:max-h-[94svh] ${tall ? "" : "flex items-center"}`}>
              <Image
                key={shot.src}
                src={shot.src}
                alt={`${project.name} — ${shot.label[lang]}`}
                width={shot.w}
                height={shot.h}
                sizes="(min-width: 1024px) 760px, 100vw"
                className="card-in h-auto w-full"
              />
            </div>
        </div>

        {/* Detalles */}
        <aside className="flex w-full shrink-0 flex-col p-6 sm:p-8 lg:w-[360px] lg:overflow-y-auto">
          <p className="font-mono text-xs text-violet">{project.kind[lang]}</p>
          <h3 className="mt-2 text-3xl font-semibold text-white">{project.name}</h3>
          {project.award && (
            <span className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-3 py-1 font-mono text-[11px] text-amber">
              <Trophy className="h-3.5 w-3.5" />
              {project.award[lang]}
            </span>
          )}
          {project.status && (
            <span className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3 py-1 font-mono text-[11px] text-amber">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
              {project.status[lang]}
            </span>
          )}
          <p className="mt-5 leading-relaxed">{project.description[lang]}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded bg-white/5 px-2.5 py-1 font-mono text-xs text-white/70">
                {t}
              </li>
            ))}
          </ul>

          {shots.length > 1 && (
            <div className="mt-6">
              <p className="mb-2 font-mono text-xs text-white/40">{t.shotsHint}</p>
              <div className="flex flex-wrap gap-2">
                {shots.map((s, i) => (
                  <button
                    key={s.src}
                    onClick={() => setIndex(i)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] transition ${
                      i === index
                        ? "border-cyan bg-cyan/10 text-cyan"
                        : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {s.label[lang]}
                  </button>
                ))}
              </div>
              {project.note && <p className="mt-3 font-mono text-[11px] text-white/35">{project.note[lang]}</p>}
            </div>
          )}

          <div className="mt-auto flex flex-wrap gap-3 pt-8 font-mono text-sm">
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className="rounded-md bg-purple px-5 py-2.5 text-white transition hover:bg-violet">
                {t.demo}
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-white/20 px-5 py-2.5 text-white transition hover:border-cyan hover:text-cyan"
              >
                {t.code}
              </a>
            )}
          </div>
        </aside>
        </div>
      </div>
    </div>
  );
}
