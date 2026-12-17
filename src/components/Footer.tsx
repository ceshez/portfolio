import { Reveal } from "@/components/Reveal";
import { profile, socials } from "@/lib/data";

const icons = {
  chat: "M4 5h16v11H8l-4 4V5Z M8 10h8 M8 13h5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2",
  code: "M8 8l-4 4 4 4 M16 8l4 4-4 4 M13.5 5l-3 14",
};

function Icon({ d }: { d: string }) {
  return (
    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-[3px] border-white bg-white/15 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={d} />
      </svg>
    </span>
  );
}

const blocks = [
  {
    color: "bg-[#bc62f6]",
    icon: icons.chat,
    title: "Cómo trabajo",
    text: "Primero entiendo el problema y después escribo el código. Te mantengo al tanto en cada paso, entrego a tiempo y cuido cada detalle de la interfaz, también en el móvil.",
    by: "Freelance · Remoto",
    sub: "Sitios web, landing pages y apps web",
    className: "md:row-span-2",
  },
  {
    color: "bg-[#0a6be3]",
    icon: icons.clock,
    title: "Respuesta rápida",
    text: "Te respondo en menos de 24 horas.",
    by: profile.location,
    sub: "Hora de Costa Rica (GMT-6)",
  },
  {
    color: "bg-[#9844e2]",
    icon: icons.code,
    title: "Mi stack",
    text: "Next.js, React, TypeScript, Node.js, PostgreSQL y Tailwind CSS.",
    by: "Frontend & Full Stack",
    sub: "IA y Web3 cuando el proyecto lo pide",
  },
];

/** Contacto + footer, con la estructura de la referencia: texto a la izquierda, bloques de color a la derecha. */
export function Footer() {
  return (
    <footer id="contacto" className="scroll-mt-16 bg-[#111111]">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] [&>*]:min-w-0">
        {/* Izquierda */}
        <div className="relative flex items-center overflow-hidden px-6 py-24 sm:px-12 lg:justify-end lg:py-28 lg:pr-20">
          <span className="float-dot pointer-events-none absolute right-[7%] top-[9%] h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden />
          <span className="float-ring pointer-events-none absolute right-[5%] bottom-[12%] h-8 w-8 max-lg:hidden rounded-full border-2 border-[#2f4a55]" aria-hidden />
          <Reveal className="w-full max-w-[34rem]">
            <h2 className="text-[clamp(2rem,4.2vw,2.6rem)] font-bold leading-[1.18] tracking-tight text-white">
              Disponible para proyectos freelance
            </h2>
            <p className="mt-8 font-mono text-[17px] font-bold leading-[1.45] text-white">
              ¿Tienes un proyecto interesante en el que necesitas ayuda?
              <br />
              Escríbeme un correo o contáctame por mis redes.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="group relative mt-24 inline-block max-w-full break-all font-mono text-[clamp(1rem,2.6vw,1.6rem)] font-medium leading-tight text-white"
            >
              <span className="absolute inset-x-[-3px] bottom-[-2px] h-[7px] bg-purple transition-all duration-300 group-hover:h-[calc(100%+4px)]" />
              <span className="relative">{profile.email}</span>
            </a>
            <ul className="mt-6 space-y-1 font-mono text-xl font-medium">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 text-white transition-colors hover:text-cyan"
                  >
                    {s.label}
                    <span className="-translate-x-1 text-base opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Derecha: bloques de color */}
        <div className="grid text-white md:grid-cols-2">
          {blocks.map((b) => (
            <div key={b.title} className={`${b.color} ${b.className ?? ""} flex flex-col px-8 py-10 sm:px-10 lg:py-12`}>
              <div className="flex items-start justify-between gap-6">
                <svg viewBox="0 0 48 34" className="h-9 w-12 opacity-90" fill="currentColor" aria-hidden>
                  <path d="M0 34V20C0 9 6 2 18 0l2 5c-6 2-9 6-9 11h8v18H0Zm28 0V20C28 9 34 2 46 0l2 5c-6 2-9 6-9 11h8v18H28Z" />
                </svg>
                <Icon d={b.icon} />
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-white/70">{b.title}</p>
              <p className="mt-3 text-[17px] leading-relaxed">{b.text}</p>
              <p className="mt-6 text-lg font-bold">- {b.by}</p>
              <p className="text-sm font-semibold">{b.sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/[0.06] px-6 py-6 text-center font-mono text-xs text-white/40">
        © 2026. Hecho con pasión por {profile.fullName}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
