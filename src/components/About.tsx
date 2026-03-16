"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Track scroll specifically for the About section to power the gradient
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const hue1 = useTransform(scrollYProgress, [0, 1], [190, 280]); 
  const hue2 = useTransform(scrollYProgress, [0, 1], [220, 330]);

  const gradientStyle = {
    backgroundImage: useMotionTemplate`linear-gradient(135deg, hsla(${hue1}, 100%, 75%, 1), hsla(${hue2}, 100%, 75%, 1))`,
    WebkitBackgroundClip: "text",
    color: "transparent",
    display: "inline-block",
  };

  const Highlight = ({ children }: { children: React.ReactNode }) => (
    <motion.span style={gradientStyle} className="font-medium px-1">
      {children}
    </motion.span>
  );

  return (
    <section ref={containerRef} className="bg-black text-white px-8 py-32 relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-12"
        >
          {/* Header */}
          <div className="md:col-span-5">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 sticky top-32">
              Who is <br />
              <span className="text-zinc-500">The Architect?</span>
            </h2>
          </div>

          {/* Content */}
          <div className="md:col-span-7 space-y-8 text-lg text-zinc-400 font-light leading-relaxed">
            <p>
              I am a Computer Science and Engineering student at RV University with a profound passion for pushing the limits of <Highlight>artificial intelligence</Highlight> and <Highlight>Autonomous Systems</Highlight>. 
              Bridging the gap between <Highlight>Deep Learning</Highlight> theory and <Highlight>Robust Engineering</Highlight>, I create intelligent <Highlight>Computer Vision</Highlight> models 
              and <Highlight>Natural Language Processing (NLP)</Highlight> solutions designed to solve complex, real-world challenges.
            </p>
            <p>
              With a background rooted in <Highlight>Mathematics</Highlight> and high-performance computing, my work leverages frameworks like <Highlight>PyTorch</Highlight>, <Highlight>Scikit-learn</Highlight>, 
              and <Highlight>Flask</Highlight> to build <Highlight>Scalable Architectures</Highlight>. By utilizing advanced techniques such as <Highlight>Transformers</Highlight>, <Highlight>XGBoost</Highlight>, 
              and <Highlight>YOLO</Highlight>, I am dedicated to engineering systems that drive operational efficiency and create a lasting impact across the technology sector.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-white font-semibold mb-2">Location</h4>
                <p>Bengaluru / Remote</p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2">Focus</h4>
                <p>AI/ML Robotics, Data science</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
