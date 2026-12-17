"use client";

import { CodeCard } from "@/components/CodeCard";
import { Reveal } from "@/components/Reveal";
import { expertise, profile, stack } from "@/lib/data";
import { useLang } from "@/lib/i18n";

const icons: Record<string, React.ReactNode> = {
  frontend: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M8 20h8M12 16v4M9 9l-2 1.5L9 12M15 9l2 1.5-2 1.5" />
    </>
  ),
  backend: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
      <path d="M4.5 5.5v6.5c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5V5.5M4.5 12v6.5c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5V12" />
    </>
  ),
  ai: (
    <>
      <circle cx="12" cy="12" r="2.2" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </>
  ),
};

export function Expertise() {
  const { lang, t } = useLang();
  return (
    <section id="skills" className="relative mx-auto max-w-6xl scroll-mt-20 px-6 pb-16 pt-28">
      <Reveal className="mb-14 text-center">
        <h2 className="mask-title text-[clamp(2.6rem,6vw,4.2rem)] font-semibold leading-none tracking-tight text-white">
          <span key={lang}>{t.whatIDo}</span>
        </h2>
      </Reveal>

      {/* El cuadro de tres columnas, como la referencia */}
      <div className="relative z-10 grid border border-white/30 bg-ink/70 backdrop-blur-[2px] lg:grid-cols-3">
        {expertise.map((e, i) => (
          <Reveal
            key={e.icon}
            delay={i * 140}
            className={`group relative border-white/30 p-8 transition-colors duration-500 hover:bg-white/[0.025] sm:p-9 ${
              i < expertise.length - 1 ? "max-lg:border-b lg:border-r" : ""
            }`}
          >
            <div className="flex items-start gap-5">
              <svg
                viewBox="0 0 24 24"
                className="mt-1 h-11 w-11 shrink-0 fill-none stroke-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                strokeWidth={1.3}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {icons[e.icon]}
              </svg>
              <h3 className="text-2xl font-semibold leading-tight text-white">
                <span className="marker" style={{ "--c": e.color } as React.CSSProperties}>
                  {e.title[lang]}
                </span>
                <br />
                {e.subtitle[lang]}
              </h3>
            </div>
            <div className="mt-6 font-mono text-[14px] leading-relaxed">
              <span className="text-white/30">{"<h3>"}</span>
              <p className="my-1 ml-3 border-l border-white/20 pl-5 text-white/85 transition-colors duration-500 group-hover:border-l-[color:var(--c)]" style={{ "--c": e.color } as React.CSSProperties}>
                {e.text[lang]}
              </p>
              <span className="text-white/30">{"</h3>"}</span>
            </div>
          </Reveal>
        ))}

      </div>

      {/* Código de fondo, desvanecido, que sale por debajo del cuadro */}
      <div className="relative -mt-6 opacity-50 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] md:ml-[18%]">
        <div className="pt-10">
          <CodeCard />
        </div>
      </div>

      <Reveal className="mx-auto mt-10 max-w-3xl text-center">
        <p className="text-lg leading-relaxed text-white/80">{profile.intro[lang]}</p>
      </Reveal>

      {/* Tecnologías en movimiento */}
      <div className="marquee mt-14 overflow-hidden py-2">
        <ul className="marquee-track flex w-max gap-3">
          {[...stack, ...stack].map((s, i) => (
            <li
              key={i}
              aria-hidden={i >= stack.length || undefined}
              className="whitespace-nowrap rounded-md border border-white/10 px-4 py-2 font-mono text-xs text-white/60 transition hover:border-violet hover:text-violet"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
