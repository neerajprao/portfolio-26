"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";

const allSkills = [
  "Python", "C++", "SQL", "JavaScript", "HTML", "CSS", "PyTorch", "ROS 2", "YOLOv8", "YOLOv5", 
  "Flask", "Transformers", "Scikit-learn", "XGBoost", "CatBoost", "TabNet", "OpenCV", "NLTK", 
  "Roboflow", "Unreal Engine 5", "AirSim", "ESP32", "IoT", "Git", "GitHub", "Linux", "Arduino", 
  "SLAM", "Computer Vision", "Deep Learning", "Robotics", "NLP", "UI/UX", "Frontend", "Backend", 
  "Automation", "Analytics", "Deployment", "Preprocessing", "ML", "Logic", "Interactivity", 
  "Database", "Tracking"
];

// Chunk array into 4 rows for the marquee effect
const rows = [
  allSkills.slice(0, 11),
  allSkills.slice(11, 22),
  allSkills.slice(22, 33),
  allSkills.slice(33, 44)
];

export default function Skills() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Track scroll specifically for the Skills section to power the gradient
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Shift colors identically to the other sections
  const hue1 = useTransform(scrollYProgress, [0, 1], [190, 280]); 
  const hue2 = useTransform(scrollYProgress, [0, 1], [220, 330]);

  const skillBg = useMotionTemplate`linear-gradient(135deg, hsla(${hue1}, 90%, 60%, 0.15), hsla(${hue2}, 90%, 60%, 0.15))`;
  const skillBorder = useMotionTemplate`hsla(${hue1}, 80%, 60%, 0.5)`;
  const skillText = useMotionTemplate`hsla(${hue1}, 100%, 75%, 1)`;

  return (
    <section ref={containerRef} className="bg-black text-white px-0 py-32 relative z-20 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            Digital <span className="text-zinc-500">Arsenal.</span>
          </h2>
        </motion.div>
      </div>

      <div className="flex flex-col gap-6 relative w-full select-none">
        {rows.map((rowItems, rowIndex) => {
          // Alternate direction based on odd/even rows.
          const isEven = rowIndex % 2 === 0;
          return (
            <div key={rowIndex} className="flex whitespace-nowrap overflow-hidden w-full relative group">
              {/* Overlay gradients for fading edges */}
              <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

              <motion.div
                className="flex gap-6 w-max pl-6"
                animate={{
                  // Shift exactly one "set" of items (25% of the 4 duplicate sets)
                  x: isEven ? ["-25%", "0%"] : ["0%", "-25%"],
                }}
                transition={{
                  repeat: Infinity,
                  ease: "linear",
                  duration: 25 + (rowIndex * 3), // Slightly offset speeds for staggered look
                }}
              >
                {/* Duplicate the children 4 times to ensure seamless scrolling even on ultra-wide screens. */}
                {[...rowItems, ...rowItems, ...rowItems, ...rowItems].map((skill, itemIndex) => (
                  <motion.span
                    key={`${rowIndex}-${itemIndex}`}
                    style={{
                      background: skillBg,
                      borderColor: skillBorder,
                      color: skillText,
                    }}
                    className="px-6 py-3 text-lg font-medium border rounded-full whitespace-nowrap transition-colors duration-300 backdrop-blur-sm hover:brightness-125"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
