"use client";

import { useEffect, useRef, useState } from "react";

type Token = { t: string; c: string };
const T = (t: string, c = "text-white/70"): Token => ({ t, c });
const tag = "text-[#ff7b9c]";
const attr = "text-[#7ee0ff]";
const str = "text-amber";

// Código decorativo que queda "detrás" del cuadro de habilidades.
const lines: { indent: number; tokens: Token[] }[] = [
  { indent: 0, tokens: [T("<html ", tag), T("lang", attr), T("="), T('"es-CR"', str), T(">", tag)] },
  { indent: 1, tokens: [T("<head>", tag)] },
  { indent: 2, tokens: [T("<title>", tag), T("Lo que hago"), T("</title>", tag)] },
  { indent: 1, tokens: [T("</head>", tag)] },
  { indent: 1, tokens: [T("<body>", tag)] },
  { indent: 2, tokens: [T("<h1>", tag), T("Interfaces que se sienten bien al usarlas"), T("</h1>", tag)] },
  { indent: 2, tokens: [T("<p>", tag)] },
  { indent: 3, tokens: [T("Primero entiendo el problema, después escribo el código.")] },
  { indent: 3, tokens: [T("Y sí, le dedico demasiado tiempo a las animaciones.")] },
  { indent: 2, tokens: [T("</p>", tag)] },
  { indent: 2, tokens: [T("<span ", tag), T("class", attr), T("="), T('"pura-vida"', str), T(">", tag), T("¡Hola, mundo! 🇨🇷"), T("</span>", tag)] },
  { indent: 1, tokens: [T("</body>", tag)] },
  { indent: 0, tokens: [T("</html>", tag)] },
];

const lineLen = lines.map((l) => l.tokens.reduce((n, t) => n + t.t.length, 0));
const starts = lineLen.map((_, i) => lineLen.slice(0, i).reduce((a, b) => a + b, 0));
const total = lineLen.reduce((a, b) => a + b, 0);

/** Bloque de código que se escribe solo cuando aparece en pantalla. */
export function CodeCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const step = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? total : 3;
    let timer: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = setInterval(() => {
          setChars((c) => {
            if (c + step >= total) clearInterval(timer);
            return Math.min(c + step, total);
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
