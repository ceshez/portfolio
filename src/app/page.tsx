import { BackToTop } from "@/components/BackToTop";
import { Effects } from "@/components/Effects";
import { Experience } from "@/components/Experience";
import { Expertise } from "@/components/Expertise";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Effects />
      <Nav />
      <main className="relative">
        <Hero />

        <Expertise />
        <Work />

        <Experience />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
