import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-jb",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Carlos Sánchez — Desarrollador Web",
  description:
    "Portfolio de Carlos Sánchez, desarrollador web frontend y full stack en Costa Rica. Creando Zyphen, automatizaciones con IA para negocios.",
  openGraph: {
    title: "Carlos Sánchez — Desarrollador Web",
    description: "Desarrollador web frontend y full stack. Creando Zyphen.",
    type: "website",
    locale: "es_CR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${poppins.variable} ${mono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
