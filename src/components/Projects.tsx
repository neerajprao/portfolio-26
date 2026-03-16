"use client";

import { useRef } from "react";
import { Github } from "lucide-react";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";

export default function Projects() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Track scroll through the projects section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Map scroll progress to a shifting color hue (Cyan/Blue -> Purple/Pink)
  const hue1 = useTransform(scrollYProgress, [0, 1], [190, 280]); 
  const hue2 = useTransform(scrollYProgress, [0, 1], [220, 330]);

  // Create dynamic CSS values that framer-motion will apply to inline styles
  const skillBg = useMotionTemplate`linear-gradient(135deg, hsla(${hue1}, 90%, 60%, 0.15), hsla(${hue2}, 90%, 60%, 0.15))`;
  const skillBorder = useMotionTemplate`hsla(${hue1}, 80%, 60%, 0.5)`;
  const skillText = useMotionTemplate`hsla(${hue1}, 100%, 75%, 1)`;

  const projects = [
    {
      id: 1,
      title: "Autonomous Fire Suppression System",
      description: "An intelligent vision-based system leveraging YOLOv5 for real-time hazard detection and a closed-loop pan-tilt mechanism for precision-targeted fire suppression.",
      link: "https://github.com/neerajprao/Fire-Suppression-System",
      skills: ["YOLOv5", "PyTorch", "OpenCV", "Robotics"],
    },
    {
      id: 2,
      title: "IoT-Enabled Inventory Management",
      description: "An end-to-end smart retail solution integrating ESP32 sensors for real-time stock monitoring with machine learning models to forecast price trends.",
      link: "https://github.com/neerajprao/Smart-inventory-management-with-dynamic-pricing",
      skills: ["IoT", "CatBoost", "Flask", "Analytics"],
    },
    {
      id: 3,
      title: "Multi-QR Code Detection",
      description: "A computer vision solution utilizing YOLOv8 to automate the simultaneous detection and localization of multiple QR codes on medicine packaging.",
      link: "https://github.com/neerajprao/1P-QR-code-detection",
      skills: ["YOLOv8", "Vision", "Roboflow", "Automation"],
    },
    {
      id: 4,
      title: "Customer Churn Prediction Engine",
      description: "A comprehensive predictive platform that benchmarks classical machine learning against advanced tabular deep learning architectures.",
      link: "https://github.com/neerajprao/Churn_Prediction",
      skills: ["TabNet", "XGBoost", "Deep-Learning", "Deployment"],
    },
    {
      id: 5,
      title: "Autonomous Tactical Drone (ATRD)",
      description: "A sophisticated robotics workspace integrating ROS 2 and YOLOv8 for autonomous navigation and real-time object detection in tactical simulation environments.",
      link: "https://github.com/neerajprao/atrd_ws",
      skills: ["ROS2", "YOLOv8", "Simulation", "Robotics"],
    },
    {
      id: 6,
      title: "Educational Website",
      description: "A responsive multi-page academic platform featuring interactive course modules and a streamlined user interface for seamless online learning.",
      link: "https://github.com/neerajprao/Educational-Website",
      skills: ["HTML", "CSS", "JavaScript", "UI/UX"],
    },
    {
      id: 7,
      title: "Tic-Tac-Toe Game",
      description: "A logic-based web application implementing core game algorithms with a dynamic interface for real-time player interaction and state management.",
      link: "https://github.com/neerajprao/Tic-Tac-Toe-game",
      skills: ["JavaScript", "Logic", "Frontend", "Interactivity"],
    },
    {
      id: 8,
      title: "Text Summarizer",
      description: "An NLP-powered tool that utilizes transformer-based models to extract key information and generate concise summaries from lengthy documents.",
      link: "https://github.com/neerajprao/Text-Summerizer",
      skills: ["NLP", "Transformers", "Python", "NLTK"],
    },
    {
      id: 9,
      title: "Sentiment Analyzer",
      description: "A machine learning application designed to classify emotional tone within text data using advanced linguistic processing and classification algorithms.",
      link: "https://github.com/neerajprao/Sentiment-Analyzer",
      skills: ["Scikit-learn", "Preprocessing", "ML", "Analysis"],
    },
    {
      id: 10,
      title: "Gym Logger",
      description: "A specialized tracking application for monitoring workout metrics, progress data, and fitness performance through a structured database.",
      link: "https://github.com/neerajprao/Gym-logger",
      skills: ["Database", "Backend", "Flask", "Tracking"],
    }
  ];

  return (
    <section ref={containerRef} className="min-h-screen bg-black text-white px-8 py-32 relative z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight">
          Selected <span className="text-zinc-500">Works.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p) => (
            <a 
              key={p.id}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md p-8 transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 flex flex-col h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="absolute -inset-1 rounded-2xl bg-white/20 blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-end items-start mb-6">
                  <Github className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors" />
                </div>
                
                <div className="flex flex-col flex-grow">
                  <h3 className="text-2xl font-semibold tracking-tight mb-3 group-hover:translate-x-2 transition-transform duration-300">
                    {p.title}
                  </h3>
                  <p className="text-zinc-400 text-sm font-light leading-relaxed mb-8 flex-grow">
                    {p.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {p.skills.map(skill => (
                      <motion.span 
                        key={skill} 
                        style={{
                          background: skillBg,
                          borderColor: skillBorder,
                          color: skillText,
                        }}
                        className="px-3 py-1 text-xs font-medium border rounded-full transition-colors duration-300"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
