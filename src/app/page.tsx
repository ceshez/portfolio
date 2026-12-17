import { BackToTop } from "@/components/BackToTop";
import { Effects } from "@/components/Effects";
import { Expertise } from "@/components/Expertise";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { Trophy } from "@/components/Trophy";
import { Work } from "@/components/Work";
import { timeline } from "@/lib/data";

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mb-14">
      <p className="mb-3 font-mono text-sm text-cyan">
        <span className="text-white/30">{"// "}</span>
        {kicker}
      </p>
      <h2 className="mask-title text-[clamp(2.4rem,6vw,4rem)] font-semibold leading-none tracking-tight text-white">
        <span>{title}</span>
      </h2>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <Effects />
      <Nav />
      <main className="relative">
        <Hero />

        <Expertise />
        <Work />

        {/* Trayectoria */}
        <section id="trayectoria" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-28">
          <SectionTitle kicker="trayectoria" title="Experiencia & educación" />
          <ol className="relative border-l border-white/10 md:ml-48">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.title + t.place} delay={i * 80} className="relative mb-14 pl-8 last:mb-0">
                <span
                  className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 bg-ink ${
                    t.highlight ? "border-amber shadow-[0_0_0_6px_rgba(255,179,107,0.15)]" : "border-cyan"
                  }`}
                />
                <p className="mb-2 font-mono text-sm text-white/45 md:absolute md:-left-48 md:top-1 md:w-40 md:text-right">
                  {t.date}
                </p>
                <h3 className="text-2xl font-semibold text-white">
                  {t.highlight && <Trophy className="mr-2 inline h-6 w-6 -translate-y-0.5 text-amber" />}
                  {t.title}{" "}
                  <span className={t.highlight ? "text-amber" : "text-cyan"}>@ {t.place}</span>
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed">{t.text}</p>
                {t.image && (
                  <div className="group mt-5 max-w-md overflow-hidden rounded-lg border border-white/10">
                    <Image
                      src={t.image.src}
                      alt={t.image.alt}
                      width={t.image.w}
                      height={t.image.h}
                      sizes="448px"
                      className="w-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <li key={tag} className="rounded bg-white/5 px-2.5 py-1 font-mono text-xs text-white/60">
                      {tag}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
