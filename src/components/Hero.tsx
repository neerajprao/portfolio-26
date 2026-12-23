import { ArrowDown, FileText, Github } from "lucide-react";
import { site } from "@/data/site";

export const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors";
export const buttonPrimary = `${buttonBase} bg-white text-black hover:bg-zinc-200`;
export const buttonSecondary = `${buttonBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/10`;

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/10"
    >
      {/* Dark backdrop with a faint warm glow. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(249,115,22,0.18),transparent_55%)]"
      />

      {/* Single column: the text carries the hero on its own, with the glow filling the
          right side on wide screens. */}
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28 lg:py-32">
        <div className="fade-up max-w-4xl">
          <h1 id="hero-heading" className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {site.name}
          </h1>
          <p className="mt-6 max-w-3xl text-2xl leading-snug text-zinc-200 sm:text-3xl lg:text-4xl lg:leading-tight">
            {site.headline}
          </p>
          <p className="mt-5 text-base text-zinc-400 sm:text-lg">{site.subline}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className={buttonPrimary}>
              View projects <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
              <FileText className="h-4 w-4" aria-hidden /> Resume
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
              <Github className="h-4 w-4" aria-hidden /> GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
