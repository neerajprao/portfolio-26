import Image from "next/image";
import type { Media } from "@/data/projects";
import ResultsChart from "./ResultsChart";

export default function ProjectMedia({ media, large = false }: { media: Media; large?: boolean }) {
  if (media.kind === "video") {
    return (
      <figure>
        {/* preload="none" + poster: nothing but the poster downloads until play is pressed. */}
        <video
          controls
          playsInline
          preload="none"
          poster={media.poster}
          width={media.width}
          height={media.height}
          aria-label={media.caption}
          className="h-auto w-full rounded-lg border border-white/10 bg-zinc-900"
        >
          <source src={media.src} type="video/mp4" />
          Your browser can&apos;t play this video.{" "}
          <a href={media.src} className="underline">
            Download it
          </a>
          .
        </video>
        <figcaption className="mt-2 text-sm text-zinc-400">{media.caption}</figcaption>
      </figure>
    );
  }

  if (media.kind === "chart") {
    return <ResultsChart media={media} />;
  }

  if (media.kind === "image") {
    return (
      <figure>
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={large ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
          className="h-auto w-full rounded-lg border border-white/10 bg-zinc-900"
        />
        <figcaption className="mt-2 text-sm text-zinc-400">{media.caption}</figcaption>
      </figure>
    );
  }

  return (
    <figure>
      <div className="rounded-lg border border-white/10 bg-zinc-950 p-4 sm:p-5">
        <p className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-400">{media.label}</p>
        <ol className="grid gap-2">
          {media.steps.map((s, i) => (
            <li key={s.title} className="flex items-start gap-3">
              <span
                aria-hidden
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-orange-400/50 font-mono text-xs text-orange-300"
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2">
                <p className="text-sm font-medium text-white">{s.title}</p>
                <p className="text-sm text-zinc-400">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-2 text-sm text-zinc-400">{media.caption}</figcaption>
    </figure>
  );
}
