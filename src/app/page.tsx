import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Capability } from "@/components/sections/Capability";
import { Range } from "@/components/sections/Range";
import { Trade } from "@/components/sections/Trade";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { BrassCastingBackground } from "@/components/three/BrassCastingBackground";

export default function Home() {
  return (
    <>
      <BrassCastingBackground />
      <Nav />
      <main className="relative z-[2]">
        <Hero />
        <About />
        <Capability />
        <Range />
        <Trade />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
