import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";
import { buttonBase, buttonPrimary } from "./Hero";
import SectionHeading from "./SectionHeading";

const buttonGrad = `${buttonBase} border-grad hover:brightness-125`;

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="contact-heading" first="Get" rest="in touch" />
        <p className="mt-4 max-w-xl text-lg text-zinc-300">
          I&apos;m looking for AI/ML internships. Email me or find me on LinkedIn.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className={buttonPrimary}>
            <Mail className="h-4 w-4" aria-hidden /> {site.email}
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={buttonGrad}>
            <Linkedin className="h-4 w-4 text-[hsl(var(--h1)_100%_78%)]" aria-hidden />
            <span className="text-grad">LinkedIn</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className={buttonGrad}>
            <Github className="h-4 w-4 text-[hsl(var(--h1)_100%_78%)]" aria-hidden />
            <span className="text-grad">GitHub</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className={buttonGrad}>
            <FileText className="h-4 w-4 text-[hsl(var(--h1)_100%_78%)]" aria-hidden />
            <span className="text-grad">Resume</span>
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
