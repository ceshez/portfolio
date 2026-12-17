"use client";

import { useSyncExternalStore } from "react";
import { ui, type Lang } from "@/lib/data";

// Idioma de la página: inglés por defecto; el que elija la persona se guarda en el navegador.
const KEY = "lang";
const listeners = new Set<() => void>();

function read(): Lang {
  try {
    return localStorage.getItem(KEY) === "es" ? "es" : "en";
  } catch {
    return "en";
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function setLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {}
  document.documentElement.lang = lang;
  listeners.forEach((cb) => cb());
}

/** Devuelve el idioma actual y los textos de la interfaz en ese idioma. */
export function useLang() {
  const lang = useSyncExternalStore(subscribe, read, () => "en" as Lang);
  return { lang, t: ui[lang] };
}
