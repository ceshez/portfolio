import { BackToTop } from "@/components/BackToTop";
import { Effects } from "@/components/Effects";
import { Expertise } from "@/components/Expertise";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { Work } from "@/components/Work";
import { profile, socials, timeline } from "@/lib/data";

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
                  {t.highlight && <span className="mr-2">🏆</span>}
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

      {/* Contacto + footer, como la referencia */}
      <footer id="contacto" className="relative scroll-mt-0 overflow-hidden bg-[#111013] px-6 pb-24 pt-32 text-center sm:pb-10">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple/20 blur-[120px]" />
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight tracking-tight text-white">
            Disponible para proyectos freelance
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-mono text-[15px] font-medium leading-relaxed text-white">
            ¿Tienes un proyecto interesante en el que necesitas ayuda?
            <br />
            Escríbeme un correo o contáctame por mis redes.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="group relative mt-14 inline-block font-mono text-[clamp(1rem,3vw,1.5rem)] font-medium text-white"
          >
            <span className="relative z-10">{profile.email}</span>
            <span className="absolute inset-x-0 bottom-0.5 -z-0 h-[6px] bg-purple transition-all duration-300 group-hover:h-full" />
          </a>
          <ul className="mt-10 space-y-3 font-mono text-lg font-medium">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-white transition-colors hover:text-cyan">
                  {s.label}
                  <span className="translate-x-[-4px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mt-24 font-mono text-xs text-white/35">
          © 2026. Hecho con pasión por {profile.fullName} · {profile.location}
        </p>
      </footer>
      <BackToTop />
    </>
  );
}
