// Roles, dates and results as given by Neeraj (Dec 2026). The internship code is not
// public, so these could not be checked against a repo.
// TODO(neeraj): confirm whether you may share the internship repos before linking them.
const roles = [
  {
    title: "Software Engineer Intern",
    org: "U R Rao Satellite Centre (ISRO)",
    dates: "Jul – Aug 2026",
    dateTime: "2026-07",
    summary:
      "Built a layout optimiser for spacecraft electronics using Differential Evolution, CMA-ES and PPO.",
  },
  {
    title: "Software Engineer Intern",
    org: "Central Manufacturing Technology Institute (CMTI)",
    dates: "Jun 2026",
    dateTime: "2026-06",
    summary:
      "Generated 13 million quantum random bits on an IBM Quantum processor; the output passed all 15 NIST SP 800-22 tests.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-white/10 px-5 py-20 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="experience-heading" className="text-4xl font-bold tracking-tight md:text-5xl">
          Experience
        </h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-2">
          {roles.map((r) => (
            <li key={r.org} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                <time dateTime={r.dateTime}>{r.dates}</time>
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">{r.org}</h3>
              <p className="text-zinc-300">{r.title}</p>
              <p className="mt-3 text-zinc-300">{r.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
