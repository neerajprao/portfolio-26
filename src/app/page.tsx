"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-black min-h-screen font-sans selection:bg-white selection:text-black">
      {/* Scroll section */}
      <div ref={containerRef} className="h-[400vh] md:h-[500vh] relative w-full">
        {/* Sticky container perfectly containing Canvas & Overlays */}
        <div className="sticky top-0 h-screen w-full overflow-hidden relative">
          <ScrollyCanvas scrollYProgress={scrollYProgress} />
          <Overlay scrollYProgress={scrollYProgress} />
        </div>
      </div>
      
      {/* Post-scroll section */}
      <div className="relative z-20 bg-black">
        <About />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </div>
    </main>
  );
}
