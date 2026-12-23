import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";
import { buttonPrimary, buttonSecondary } from "./Hero";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="contact-heading" className="text-4xl font-bold tracking-tight md:text-5xl">
          Contact
        </h2>
        <p className="mt-4 max-w-xl text-lg text-zinc-300">
          I&apos;m looking for AI/ML and robotics internships. Email me or find me on LinkedIn.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className={buttonPrimary}>
            <Mail className="h-4 w-4" aria-hidden /> {site.email}
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
            <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
            <Github className="h-4 w-4" aria-hidden /> GitHub
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
            <FileText className="h-4 w-4" aria-hidden /> Resume
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <footer className="mt-20 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-zinc-400 md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name}</p>
          <p>Built with Next.js</p>
        </footer>
      </div>
    </section>
  );
}
