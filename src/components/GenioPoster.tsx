"use client";

import Image from "next/image";
import { useLang } from "@/lib/i18n";

/** Portada diseñada de GENIO: la mascota GIO sobre el morado de la marca. */
export function GenioPoster() {
  const { lang } = useLang();
  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_70%_40%,#8f5bff,#3b1d8f_45%,#140a33)]">
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.15)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute left-[8%] top-1/2 -translate-y-1/2">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60">no-code · drag & drop</p>
        <p className="mt-2 text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none text-white">GENIO</p>
        <p className="mt-3 max-w-[15rem] text-sm text-white/75">
          {lang === "en" ? "Your website, ready without writing a single line of code." : "Tu sitio web listo, sin escribir una línea de código."}
        </p>
        <div className="mt-5 flex gap-2">
          {(lang === "en" ? ["Hero", "Gallery", "Contact"] : ["Hero", "Galería", "Contacto"]).map((b) => (
            <span key={b} className="rounded-md border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[10px] text-white">
              + {b}
            </span>
          ))}
        </div>
      </div>
      <Image
        src="/projects/genio-mascota.png"
        alt=""
        width={1144}
        height={1050}
        sizes="300px"
        className="absolute -right-[4%] bottom-[-6%] w-[48%] max-w-[320px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:-rotate-3 group-hover:scale-105"
      />
    </div>
  );
}
