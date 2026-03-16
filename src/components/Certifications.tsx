"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const certs = [
  {
    date: "Jan 2026",
    title: "Deloitte Data Analytics Job Simulation",
    issuer: "Deloitte",
    link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_nBGv6GJbLXrhxwz9d_1769231193935_completion_certificate.pdf",
    credentialId: "gkbDiKDojwbQy4iAC",
    skills: ["Data Analytics", "Data Visualization", "Data Modeling", "Dashboard Design"],
  },
  {
    date: "Dec 2025",
    title: "IBM SkillsBuild Artificial Intelligence Fundamentals",
    issuer: "IBM",
    link: "https://skills.yourlearning.ibm.com/certificate/share/9e80900868ewogICJvYmplY3RJZCIgOiAiUExBTi03OTEzRUUxREIwMzAiLAogICJsZWFybmVyQ05VTSIgOiAiNDA4ODM3NVJFRyIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIgp990ce699572-10",
    credentialId: "PLAN-7913EE1DB030",
    skills: ["AI Foundations", "Natural Language Processing", "Computer Vision", "Machine Learning Basics"],
  },
];

export default function Certifications() {
  return (
    <section className="bg-black text-white px-8 py-32 relative z-20 border-t border-white/5 overflow-hidden">
      <div className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-zinc-500">Certifications.</span>
          </h2>
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-12 space-y-16">
          {certs.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="absolute w-3 h-3 bg-white rounded-full -left-[45px] top-2 md:-left-[54px] shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
              
              <a 
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-mono text-zinc-400">{cert.date}</span>
                  <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-2xl font-semibold mb-1 group-hover:translate-x-1 transition-transform">{cert.title}</h3>
                <p className="text-zinc-400 text-sm mb-4 uppercase tracking-widest">{cert.issuer}</p>
                
                <p className="text-zinc-500 text-sm mb-6 font-mono">
                  Credential ID: {cert.credentialId}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 text-xs font-medium border border-white/10 rounded-full text-zinc-300 bg-white/5">
                      {skill}
                    </span>
                  ))}
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
