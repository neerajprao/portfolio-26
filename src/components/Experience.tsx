import SectionHeading from "./SectionHeading";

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
        <SectionHeading id="experience-heading" first="Work" rest="experience" />
        {/* Timeline: a gradient line with a gradient dot per role. */}
        <ol className="relative mt-10 grid gap-10 pl-8 md:pl-10">
          <span aria-hidden className="bg-grad absolute bottom-2 left-[7px] top-2 w-0.5 rounded-full" />
          {roles.map((r) => (
            <li key={r.org} className="relative">
              <span
                aria-hidden
                className="bg-grad absolute -left-8 top-1.5 h-4 w-4 rounded-full ring-4 ring-black md:-left-10"
              />
              <p className="text-sm font-medium uppercase tracking-wider text-zinc-400">
                <time dateTime={r.dateTime}>{r.dates}</time>
              </p>
              <h3 className="mt-1 text-xl font-semibold text-white md:text-2xl">{r.org}</h3>
              <p className="text-zinc-300">{r.title}</p>
              <p className="mt-3 max-w-3xl text-zinc-300">{r.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
