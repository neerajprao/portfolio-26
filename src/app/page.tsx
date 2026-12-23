import SiteHeader from "@/components/SiteHeader";
import ScrollEffects from "@/components/ScrollEffects";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-white px-4 py-2 text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <ScrollEffects />
      <main id="main" className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
        <Hero />
        <Experience />
        <Projects />
        <About />
        <Skills />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
