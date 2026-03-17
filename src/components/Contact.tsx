"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-black text-white px-8 py-32 relative z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between md:items-end gap-12">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 leading-none">
            Let's build <br />
            <span className="text-zinc-500">the future.</span>
          </h2>
          <p className="text-zinc-400 text-lg font-light">
            Currently open for new opportunities and collaborations. <br className="hidden md:block"/>
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col space-y-4"
        >
          <a href="mailto:neerajprao113838@gmail.com" className="group flex items-center justify-between gap-4 py-4 px-6 rounded-full border border-white/20 hover:border-white text-lg font-medium transition-all hover:bg-white/10">
            <span className="bg-gradient-to-r from-[hsl(190,100%,75%)] to-[hsl(280,100%,75%)] bg-clip-text text-transparent group-hover:from-white group-hover:to-white transition-all">neerajprao113838@gmail.com</span>
            <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform text-[hsl(280,100%,75%)] group-hover:text-white" />
          </a>
          
          <div className="flex flex-wrap md:flex-nowrap gap-4">
            <a href="https://www.linkedin.com/in/neeraj-p-rao/" target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-4 px-6 rounded-full border border-white/20 hover:border-white text-sm font-medium transition-all hover:bg-white/10 group">
              <span className="bg-gradient-to-r from-[hsl(190,100%,75%)] to-[hsl(280,100%,75%)] bg-clip-text text-transparent group-hover:from-white group-hover:to-white transition-all">LinkedIn</span>
            </a>
            <a href="https://github.com/neerajprao" target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-4 px-6 rounded-full border border-white/20 hover:border-white text-sm font-medium transition-all hover:bg-white/10 group">
              <span className="bg-gradient-to-r from-[hsl(190,100%,75%)] to-[hsl(280,100%,75%)] bg-clip-text text-transparent group-hover:from-white group-hover:to-white transition-all">GitHub</span>
            </a>
            <a href="https://drive.google.com/file/d/1NBJsTM8Wwx3Skz2Rv5a6HW7s7XHX_Cz1/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-4 px-6 rounded-full border border-white/20 hover:border-white text-sm font-medium transition-all hover:bg-white/10 group">
              <span className="bg-gradient-to-r from-[hsl(190,100%,75%)] to-[hsl(280,100%,75%)] bg-clip-text text-transparent group-hover:from-white group-hover:to-white transition-all">Resume</span>
            </a>
          </div>
        </motion.div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-600">
        <p>&copy; {new Date().getFullYear()} Neeraj P Rao. All rights reserved.</p>
        <p>Built with Next.js, Framer Motion &amp; ♥</p>
      </div>
    </section>
  );
}
