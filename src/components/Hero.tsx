import Image from "next/image";
import { ArrowDown, FileText, Github } from "lucide-react";
import { site } from "@/data/site";

export const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors";
// Main action: the full signature gradient with black text (contrast above 8:1).
export const buttonPrimary = `${buttonBase} bg-grad-full text-black hover:brightness-110`;
export const buttonSecondary = `${buttonBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/10`;

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-white/10"
    >


      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:px-8 md:py-24 lg:py-28 lg:grid-cols-12 lg:gap-12">
        <div className="fade-up lg:col-span-7">
          <h1 id="hero-heading" className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {site.name}
          </h1>
          <p className="mt-5 max-w-2xl text-2xl leading-snug text-zinc-200 sm:text-3xl">
            {site.headlineStart}
            <span className="text-grad">{site.headlineKey}</span>
            {site.headlineEnd}
          </p>
          <p className="mt-4 text-base text-zinc-400 sm:text-lg">{site.subline}</p>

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

        {/* TODO(neeraj): hero portrait. The old scroll frames carried a "Veo" watermark, so
            they were removed. Send a real photo to use here; until then this slot shows a
            screenshot of Helping Eyes (Helping_Eyes/demo/medicine_strip.jpg). */}
        <figure className="fade-up relative lg:col-span-5 [animation-delay:120ms]">
          {/* Soft gradient glow behind the image: radial gradients, no blur filter. */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-10 -z-10"
            style={{
              background:
                "radial-gradient(closest-side at 30% 40%, hsl(var(--h1) 100% 60% / 0.4), transparent), radial-gradient(closest-side at 75% 65%, hsl(var(--h2) 100% 60% / 0.35), transparent)",
            }}
          />
          <div className="overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
            <Image
              src="/projects/he-medicine-strip.webp"
              alt="Helping Eyes in a browser: a photo of a Dapagliflozin 10 mg tablet strip on the left; on the right, the question 'What is the strength of these tablets?' and the answer 'The strength of these tablets is 10 milligrams.'"
              width={1280}
              height={1000}
              sizes="(min-width: 1152px) 440px, (min-width: 1024px) 38vw, 92vw"
              preload
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-zinc-400">
            Featured: Helping Eyes answering a spoken question about a tablet strip.{" "}
            <a href="#helping-eyes" className="text-zinc-200 underline underline-offset-4 hover:text-white">
              See the project
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
