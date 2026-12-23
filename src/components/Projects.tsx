import { ArrowUpRight, Github } from "lucide-react";
import { earlierProjects, projects, type Media, type Project } from "@/data/projects";
import { site } from "@/data/site";
import ProjectMedia from "./ProjectMedia";
import SectionHeading from "./SectionHeading";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="mb-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400">{children}</h4>
  );
}

const mediaKey = (m: Media) => ("src" in m ? m.src : m.title);

// Result text marks its key numbers with **double asterisks**; those get the gradient.
function Highlighted({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <span key={i} className="text-grad font-semibold">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-fit items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight className="h-4 w-4" aria-hidden />
    </a>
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
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
          <Label>{p.resultsLabel ?? (p.results.length > 1 ? "Results" : "Result")}</Label>
          <ul className="grid gap-3">
            {p.results.map((r) => (
              <li key={r.headline}>
                <p className="font-medium text-white">
                  <Highlighted text={r.headline} />
                </p>
                {r.note && <p className="mt-1 text-sm text-zinc-400">{r.note}</p>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Label>Stack</Label>
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="pill px-3 py-1 text-xs font-medium">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <ul className="grid gap-2">
          <li>
            <ExternalLink href={p.repo}>
              <Github className="h-4 w-4" aria-hidden />
              Code on GitHub<span className="sr-only">: {p.title} (opens in a new tab)</span>
            </ExternalLink>
          </li>
          {p.links?.map((l) => (
            <li key={l.href}>
              <ExternalLink href={l.href}>
                {l.label}
                <span className="sr-only">: {p.title} (opens in a new tab)</span>
              </ExternalLink>
              {l.note && <p className="text-xs text-zinc-400">{l.note}</p>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Title({ p, large = false }: { p: Project; large?: boolean }) {
  return (
    <div className="mb-5">
      <div className="flex flex-wrap items-center gap-3">
        <h3
          id={`${p.id}-title`}
          className={`${large ? "text-3xl md:text-4xl" : "text-2xl"} font-semibold tracking-tight text-white`}
        >
          {p.title}
        </h3>
        {p.badge && (
          <span className="rounded-full border border-white/20 px-2.5 py-0.5 font-mono text-xs uppercase tracking-wider text-zinc-300">
            {p.badge}
          </span>
        )}
      </div>
      {(p.team || p.notice) && (
        <p className="mt-2 text-sm text-zinc-400">
          {p.team}
          {p.team && p.notice && " · "}
          {p.notice && <span className="text-amber-200">{p.notice}</span>}
        </p>
      )}
    </div>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-b border-white/10 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="projects-heading" first="Selected" rest="projects" />
        <p className="mt-3 max-w-2xl text-zinc-400">
          LLM, speech and vision work. Each card shows what I measured and links to the code.
        </p>

        {/* Featured project */}
        <article
          id={featured.id}
          aria-labelledby={`${featured.id}-title`}
          className="card-grad mt-12 rounded-2xl p-5 md:p-8"
        >
          <Title p={featured} large />
          <div className="mb-8 grid gap-6 md:grid-cols-2">
            {featured.media.map((m) => (
              <ProjectMedia key={mediaKey(m)} media={m} large />
            ))}
          </div>
          <ProjectText p={featured} columns />
        </article>

        {/* Other main projects */}
        <div className="mt-8 grid gap-8">
          {rest.map((p) => (
            <article
              key={p.id}
              id={p.id}
              aria-labelledby={`${p.id}-title`}
              className="card-grad grid gap-6 rounded-2xl p-5 lg:grid-cols-12 lg:gap-8 md:p-8"
            >
              <div className="grid content-start gap-6 lg:col-span-5">
                {p.media.map((m) => (
                  <ProjectMedia key={mediaKey(m)} media={m} />
                ))}
              </div>
              <div className="lg:col-span-7">
                <Title p={p} />
                <ProjectText p={p} />
              </div>
            </article>
          ))}
        </div>

        {/* Earlier projects: one line each, no media. */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold tracking-tight text-white">Earlier projects</h3>
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {earlierProjects.map((p) => (
              <li key={p.repo} className="grid gap-1 py-4 md:grid-cols-12 md:gap-6">
                <p className="font-medium text-white md:col-span-3">{p.title}</p>
                <p className="text-zinc-300 md:col-span-7">{p.summary}</p>
                <div className="md:col-span-2 md:text-right">
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-zinc-200 underline-offset-4 hover:text-white hover:underline"
                  >
                    <Github className="h-4 w-4" aria-hidden />
                    GitHub<span className="sr-only">: {p.title} (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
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
