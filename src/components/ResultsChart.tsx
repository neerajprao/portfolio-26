import type { ChartMedia, ChartRow } from "@/data/projects";

// Series fills use the static signature gradients (they don't shift on scroll, so a
// series keeps its look): LoRA blue -> purple, QLoRA purple -> pink. The untouched model
// is a neutral grey reference. Every bar also carries a text label and a value, so
// colour is never the only cue.
const tone: Record<ChartRow["series"], string> = {
  base: "#71717a",
  lora: "var(--grad-blue-purple)",
  qlora: "var(--grad-purple-pink)",
};

const ticks = [0, 50, 100];

// Narrow screens: label above the bar. From sm up: label | bar | value.
const cols = "grid grid-cols-[1fr_3.25rem] gap-x-3 sm:grid-cols-[7.5rem_1fr_3.25rem]";

function Row({ r }: { r: ChartRow }) {
  const tip = `${r.label}: ${r.display} (95% CI ${r.lo}–${r.hi}%)`;
  return (
    <li className={`group ${cols} items-center py-1.5`} title={tip}>
      <span className="col-span-2 text-sm text-zinc-300 sm:col-span-1">{r.label}</span>
      <span className="relative h-5" aria-hidden>
        <span
          className="absolute inset-y-[5px] left-0 rounded-r-[4px] transition-opacity group-hover:opacity-90"
          style={{ width: `${r.value}%`, background: tone[r.series] }}
        />
        {r.hi > r.lo && (
          <span
            className="absolute top-1/2 h-px bg-white shadow-[0_0_0_1px_rgb(0_0_0_/_0.7)]"
            style={{ left: `${r.lo}%`, width: `${r.hi - r.lo}%` }}
          >
            <span className="absolute -top-[3px] left-0 h-[7px] w-px bg-white shadow-[0_0_0_1px_rgb(0_0_0_/_0.7)]" />
            <span className="absolute -top-[3px] right-0 h-[7px] w-px bg-white shadow-[0_0_0_1px_rgb(0_0_0_/_0.7)]" />
          </span>
        )}
      </span>
      <span className="text-right font-mono text-sm tabular-nums text-white">{r.display}</span>
    </li>
  );
}

export default function ResultsChart({ media }: { media: ChartMedia }) {
  return (
    <figure>
      <div className="rounded-lg border border-white/10 bg-zinc-950 p-4 sm:p-5">
        <p className="mb-4 font-mono text-xs uppercase tracking-wider text-zinc-400">{media.title}</p>
        <div className="grid gap-6">
          {media.panels.map((panel) => (
            <div key={panel.title}>
              <p className="mb-1 text-sm font-medium text-white">
                {panel.title} <span className="font-normal text-zinc-400">(n = {panel.n})</span>
              </p>
              <ul aria-label={panel.title}>
                {panel.rows.map((r) => (
                  <Row key={r.label} r={r} />
                ))}
              </ul>
              {/* Recessive axis under the bars. */}
              <div className={cols} aria-hidden>
                <span className="hidden sm:block" />
                <span className="relative h-4 border-t border-white/15">
                  {ticks.map((t) => (
                    <span
                      key={t}
                      className="absolute top-0.5 -translate-x-1/2 font-mono text-[11px] text-zinc-400 first:translate-x-0 last:-translate-x-full"
                      style={{ left: `${t}%` }}
                    >
                      {t}%
                    </span>
                  ))}
                </span>
                <span />
              </div>
            </div>
          ))}
        </div>
        <details className="mt-4 text-sm text-zinc-300">
          <summary className="cursor-pointer text-zinc-400 hover:text-white">Show as table</summary>
          <table className="mt-3 w-full text-left">
            <thead className="text-zinc-400">
              <tr>
                <th scope="col" className="py-1 pr-3 font-normal">Test</th>
                <th scope="col" className="py-1 pr-3 font-normal">Model</th>
                <th scope="col" className="py-1 pr-3 text-right font-normal">Score</th>
                <th scope="col" className="py-1 text-right font-normal">95% CI</th>
              </tr>
            </thead>
            <tbody className="font-mono tabular-nums">
              {media.panels.flatMap((panel) =>
                panel.rows.map((r) => (
                  <tr key={panel.title + r.label} className="border-t border-white/10">
                    <td className="py-1 pr-3 font-sans">{panel.title}</td>
                    <td className="py-1 pr-3 font-sans">{r.label}</td>
                    <td className="py-1 pr-3 text-right">{r.display}</td>
                    <td className="py-1 text-right">
                      {r.lo}–{r.hi}%
                    </td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </details>
      </div>
      <figcaption className="mt-2 text-sm text-zinc-400">{media.caption}</figcaption>
    </figure>
  );
}
