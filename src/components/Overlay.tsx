"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Section 1: 0% to 25%
  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.25], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -50]);

  // Section 2: 30% to 55%
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.3, 0.5, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.3], [50, 0]);

  // Section 3: 60% to 100%
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.6, 0.9, 1], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.6], [50, 0]);

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center p-8 overflow-hidden">
        
        {/* Section 1 (Hero) */}
        <motion.div 
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
        >
          <div className="absolute top-8 left-8 md:top-12 md:left-12">
            <span className="text-white font-bold tracking-widest uppercase text-sm mix-blend-difference">Portfolio '26</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-black text-white tracking-tighter mix-blend-difference drop-shadow-2xl mb-4">
            Neeraj P Rao.<br />
            <span className="text-zinc-400 font-medium tracking-tight">Visionary Architect.</span>
          </h1>
          <p className="max-w-xl text-zinc-300 mix-blend-difference text-lg md:text-xl font-light">
            Not just building intelligent systems—redefining the limits of what's possible.
          </p>
          
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 mix-blend-difference">
            <span className="text-xs uppercase tracking-widest text-zinc-400">Scroll down</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
          </div>
        </motion.div>

        {/* Section 2 */}
        <motion.div 
          style={{ opacity: opacity2, y: y2 }}
          className="absolute inset-0 flex items-center justify-start max-w-7xl mx-auto px-8 lg:px-16 w-full"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tighter mix-blend-difference max-w-3xl text-left drop-shadow-2xl">
            Turning complex math into digital magic.
          </h2>
        </motion.div>

        {/* Section 3 */}
        <motion.div 
          style={{ opacity: opacity3, y: y3 }}
          className="absolute inset-0 flex items-center justify-end max-w-7xl mx-auto px-8 lg:px-16 w-full"
        >
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tighter mix-blend-difference max-w-3xl text-right drop-shadow-2xl justify-end">
            Matchmaking deep learning <br className="hidden md:block"/> with high-level dreaming.
          </h2>
        </motion.div>

      </div>
    </div>
  );
}
