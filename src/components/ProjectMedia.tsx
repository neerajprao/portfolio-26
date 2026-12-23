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
          // Featured: two columns from 768px, capped by the 1152px container. Others: the
          // 5/12 media column from 1024px.
          sizes={
            large
              ? "(min-width: 1152px) 536px, (min-width: 768px) 46vw, 92vw"
              : "(min-width: 1152px) 440px, (min-width: 1024px) 38vw, 92vw"
          }
          className="h-auto w-full rounded-lg border border-white/10 bg-zinc-900"
        />
        <figcaption className="mt-2 text-sm text-zinc-400">{media.caption}</figcaption>
      </figure>
    );
  }

  return null;
}
