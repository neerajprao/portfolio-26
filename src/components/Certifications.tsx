import { ArrowUpRight } from "lucide-react";

const certs = [
  {
    title: "Deloitte job simulation (via Forage)",
    detail: "Data analytics",
    date: "Jan 2026",
    link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_nBGv6GJbLXrhxwz9d_1769231193935_completion_certificate.pdf",
  },
  {
    title: "IBM SkillsBuild: Artificial Intelligence Fundamentals",
    detail: "Credential ID PLAN-7913EE1DB030",
    date: "Dec 2025",
    // TODO(neeraj): the old IBM link opened a sign-up page. Add a public credential
    // URL (e.g. a Credly badge) here when you have one.
    link: undefined,
  },
];

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certs-heading" className="border-b border-white/10 px-5 py-14 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 id="certs-heading" className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
          Online <span className="text-grad">certifications</span>
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {certs.map((c) => (
            <li key={c.title} className="text-sm">
              {c.link ? (
                <a
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-white underline-offset-4 hover:underline"
                >
                  {c.title}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <span className="font-medium text-white">{c.title}</span>
              )}
              <span className="block text-zinc-400">
                {c.detail} · {c.date}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
