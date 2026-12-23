import Image from "next/image";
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
      {/* Dark backdrop with a faint warm glow, in place of the old Veo-watermarked frames. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(249,115,22,0.18),transparent_55%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:px-8 md:py-24 lg:py-28 lg:grid-cols-12 lg:gap-12">
        <div className="fade-up lg:col-span-7">
          <h1 id="hero-heading" className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {site.name}
          </h1>
          <p className="mt-5 max-w-2xl text-2xl leading-snug text-zinc-200 sm:text-3xl">
            CS student building computer vision and robotics systems.
          </p>
          <p className="mt-4 text-base text-zinc-400 sm:text-lg">
            B.Tech CSE at RV University, Bengaluru. Graduating 2027.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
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

        {/* TODO(neeraj): hero portrait. The old scroll frames carry a "Veo" watermark in
            every frame, so they were removed. Send a real photo to use here; until then
            this slot shows the featured project's camera output. */}
        <figure className="fade-up lg:col-span-5 [animation-delay:120ms]">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
            <Image
              src="/projects/fire-detection-poster.webp"
              alt="Webcam view from the Fire Suppression System: a green YOLOv5 box around a fire image, with servo angles and PUMP: ACTIVATED overlaid."
              width={720}
              height={502}
              sizes="(min-width: 1024px) 40vw, 100vw"
              preload
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-zinc-400">
            Featured: YOLOv5 detection steering a pan-tilt water nozzle.{" "}
            <a href="#fire-suppression" className="text-zinc-200 underline underline-offset-4 hover:text-white">
              See the build
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
