import { ArrowUpRight, Github } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { site } from "@/data/site";
import ProjectMedia from "./ProjectMedia";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="mb-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400">{children}</h4>
  );
}

function ProjectText({ p, columns = false }: { p: Project; columns?: boolean }) {
  return (
    <div className={columns ? "grid gap-6 lg:grid-cols-3" : "grid gap-5"}>
      <div>
        <Label>Problem</Label>
        <p className="text-zinc-300">{p.problem}</p>
      </div>
      <div>
        <Label>What I built</Label>
        <p className="text-zinc-300">{p.built}</p>
      </div>
      <div className="grid content-start gap-5">
        {p.result && (
          <div className="rounded-lg border border-orange-400/30 bg-orange-400/[0.06] p-4">
            <Label>Result</Label>
            <p className="font-medium text-white">{p.result.headline}</p>
            {p.result.note && <p className="mt-1 text-sm text-zinc-400">{p.result.note}</p>}
          </div>
        )}
        <div>
          <Label>Stack</Label>
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li
                key={s}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-zinc-200"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
        <a
          href={p.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline"
        >
          <Github className="h-4 w-4" aria-hidden />
          Code on GitHub<span className="sr-only">: {p.title} (opens in a new tab)</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </div>
  );
}

function Title({ p, large = false }: { p: Project; large?: boolean }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <h3 className={`${large ? "text-3xl md:text-4xl" : "text-2xl"} font-semibold tracking-tight text-white`}>
        {p.title}
      </h3>
      {p.badge && (
        <span className="rounded-full border border-white/20 px-2.5 py-0.5 font-mono text-xs uppercase tracking-wider text-zinc-300">
          {p.badge}
        </span>
      )}
    </div>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-b border-white/10 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="projects-heading" className="text-4xl font-bold tracking-tight md:text-5xl">
          Projects
        </h2>
        <p className="mt-3 max-w-2xl text-zinc-400">
          Computer vision, robotics and ML work. Each card links to the code.
        </p>

        {/* Featured project */}
        <article
          id={featured.id}
          aria-labelledby={`${featured.id}-title`}
          className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-8"
        >
          <div id={`${featured.id}-title`}>
            <Title p={featured} large />
          </div>
          <div className="mb-8 grid gap-6 md:grid-cols-2">
            {featured.media.map((m) => (
              <ProjectMedia key={m.kind === "diagram" ? m.label : m.src} media={m} large />
            ))}
          </div>
          <ProjectText p={featured} columns />
        </article>

        {/* Other projects */}
        <div className="mt-8 grid gap-8">
          {rest.map((p) => (
            <article
              key={p.id}
              id={p.id}
              aria-labelledby={`${p.id}-title`}
              className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 lg:grid-cols-12 lg:gap-8 md:p-8"
            >
              <div className="lg:col-span-5">
                {p.media.map((m) => (
                  <ProjectMedia key={m.kind === "diagram" ? m.label : m.src} media={m} />
                ))}
              </div>
              <div className="lg:col-span-7">
                <div id={`${p.id}-title`}>
                  <Title p={p} />
                </div>
                <ProjectText p={p} />
              </div>
            </article>
          ))}
        </div>

        <a
          href={`${site.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 text-zinc-200 underline-offset-4 hover:text-white hover:underline"
        >
          More on GitHub <ArrowUpRight className="h-4 w-4" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
