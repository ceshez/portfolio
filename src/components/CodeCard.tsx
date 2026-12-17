"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/data";
import { useLang } from "@/lib/i18n";

type Token = { t: string; c: string };
const T = (t: string, c = "text-white/70"): Token => ({ t, c });
const tag = "text-[#ff7b9c]";
const attr = "text-[#7ee0ff]";
const str = "text-amber";

// Código decorativo que queda "detrás" del cuadro de habilidades, en cada idioma.
type Line = { indent: number; tokens: Token[] };
const build = (lang: Lang, title: string, h1: string, p1: string, p2: string, hi: string): Line[] => [
  { indent: 0, tokens: [T("<html ", tag), T("lang", attr), T("="), T(`"${lang}"`, str), T(">", tag)] },
  { indent: 1, tokens: [T("<head>", tag)] },
  { indent: 2, tokens: [T("<title>", tag), T(title), T("</title>", tag)] },
  { indent: 1, tokens: [T("</head>", tag)] },
  { indent: 1, tokens: [T("<body>", tag)] },
  { indent: 2, tokens: [T("<h1>", tag), T(h1), T("</h1>", tag)] },
  { indent: 2, tokens: [T("<p>", tag)] },
  { indent: 3, tokens: [T(p1)] },
  { indent: 3, tokens: [T(p2)] },
  { indent: 2, tokens: [T("</p>", tag)] },
  { indent: 2, tokens: [T("<span ", tag), T("class", attr), T("="), T('"pura-vida"', str), T(">", tag), T(hi), T("</span>", tag)] },
  { indent: 1, tokens: [T("</body>", tag)] },
  { indent: 0, tokens: [T("</html>", tag)] },
];

const variants: Record<Lang, Line[]> = {
  en: build("en", "What I do", "Interfaces that feel good to use", "First I understand the problem, then I write the code.", "And yes, I spend way too much time on animations.", "Hello, world! 🇨🇷"),
  es: build("es", "Lo que hago", "Interfaces que se sienten bien al usarlas", "Primero entiendo el problema, después escribo el código.", "Y sí, le dedico demasiado tiempo a las animaciones.", "¡Hola, mundo! 🇨🇷"),
};

const measure = (lines: Line[]) => {
  const lineLen = lines.map((l) => l.tokens.reduce((n, t) => n + t.t.length, 0));
  const starts = lineLen.map((_, i) => lineLen.slice(0, i).reduce((a, b) => a + b, 0));
  return { lineLen, starts, total: lineLen.reduce((a, b) => a + b, 0) };
};
const sizes = { en: measure(variants.en), es: measure(variants.es) };
const maxTotal = Math.max(sizes.en.total, sizes.es.total);

/** Bloque de código que se escribe solo cuando aparece en pantalla. */
export function CodeCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [chars, setChars] = useState(0);
  const { lang } = useLang();
  const lines = variants[lang];
  const { lineLen, starts, total } = sizes[lang];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const step = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? maxTotal : 3;
    let timer: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = setInterval(() => {
          setChars((c) => {
            if (c + step >= maxTotal) clearInterval(timer);
            return Math.min(c + step, maxTotal);
          });
        }, 18);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <div ref={ref} className="font-mono text-[11px] leading-6 sm:text-[13px]" aria-hidden>
      <pre className="overflow-hidden">
        {lines.map((line, i) => {
          const left = chars - starts[i];
          const isCurrent = left > 0 && left < lineLen[i];
          const done = chars >= total && i === lines.length - 1;
          return (
            <div key={i} data-n={i + 1} className="code-line whitespace-pre">
              <span className="border-l border-white/[0.06]" style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                <span className={isCurrent || done ? "typing-caret" : ""}>
                  {line.tokens.map((tok, j) => {
                    const before = line.tokens.slice(0, j).reduce((n, t) => n + t.t.length, 0);
                    const shown = tok.t.slice(0, Math.max(0, left - before));
                    return (
                      <span key={j} className={tok.c}>
                        {shown}
                      </span>
                    );
                  })}
                </span>
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}
