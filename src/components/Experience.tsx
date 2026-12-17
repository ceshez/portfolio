"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { Trophy } from "@/components/Trophy";
import { timeline } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export function Experience() {
  const { lang, t } = useLang();
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-28">
      <Reveal className="mb-14">
        <p className="mb-3 font-mono text-sm text-cyan">
          <span className="text-white/30">{"// "}</span>
          {t.expKicker}
        </p>
        <h2 className="mask-title text-[clamp(2.4rem,6vw,4rem)] font-semibold leading-none tracking-tight text-white">
          <span key={lang}>{t.expTitle}</span>
        </h2>
      </Reveal>
      <ol className="relative border-l border-white/10 md:ml-48">
        {timeline.map((item, i) => (
          <Reveal as="li" key={item.title.en + item.place.en} delay={i * 80} className="relative mb-14 pl-8 last:mb-0">
            <span
              className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 bg-ink ${
                item.highlight ? "border-amber shadow-[0_0_0_6px_rgba(255,179,107,0.15)]" : "border-cyan"
              }`}
            />
            <p className="mb-2 font-mono text-sm text-white/45 md:absolute md:-left-48 md:top-1 md:w-40 md:text-right">
              {item.date[lang]}
            </p>
            <h3 className="text-2xl font-semibold text-white">
              {item.highlight && <Trophy className="mr-2 inline h-6 w-6 -translate-y-0.5 text-amber" />}
              {item.title[lang]}{" "}
              <span className={item.highlight ? "text-amber" : "text-cyan"}>@ {item.place[lang]}</span>
            </h3>
            <p className="mt-3 max-w-2xl leading-relaxed">{item.text[lang]}</p>
            {item.image && (
              <div className="group mt-5 max-w-md overflow-hidden rounded-lg border border-white/10">
                <Image
                  src={item.image.src}
                  alt={item.image.alt[lang]}
                  width={item.image.w}
                  height={item.image.h}
                  sizes="448px"
                  className="w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            )}
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li key={tag.en} className="rounded bg-white/5 px-2.5 py-1 font-mono text-xs text-white/60">
                  {tag[lang]}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
