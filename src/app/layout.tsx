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
  title: "Carlos Sánchez — Web Developer",
  description:
    "Portfolio of Carlos Sánchez, frontend and full stack web developer from Costa Rica. Building Zyphen, AI automations for businesses.",
  openGraph: {
    title: "Carlos Sánchez — Web Developer",
    description: "Frontend and full stack web developer. Building Zyphen.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_CR"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${mono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
