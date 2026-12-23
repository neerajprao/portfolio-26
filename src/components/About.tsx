// Facts: final-year B.Tech CSE (AI/ML) at RV University, graduating 2027, and the two
// 2026 internships (from Neeraj). Numbers are checked in src/data/projects.ts:
// 71.1% macro-F1 on 14 unseen speakers (Ai_therapist eval/results/emotion_test.json),
// 67.2% -> 77.5% unseen-tool exact match (Fine-tuning-Qwen1.5B final_summary.json),
// 5/22 -> 22/22 expiry checks (Helping_Eyes eval/results/expiry.json).
export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-white/10 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <h2 id="about-heading" className="text-4xl font-bold tracking-tight md:col-span-4 md:text-5xl">
          About
        </h2>
        <div className="space-y-6 text-lg leading-relaxed text-zinc-300 md:col-span-8">
          <p>
            I&apos;m a final-year B.Tech CSE (AI/ML) student at RV University in Bengaluru, graduating in
            2027. I build systems around language, speech and vision models, and I test them on data they
            haven&apos;t seen: my speech emotion model scores 71.1% macro-F1 on 14 speakers it never trained
            on, and fine-tuning a 1.5B model raised its exact match on unseen tools from 67.2% to 77.5%. When a
            model is unreliable at a task, I move that part into code: in Helping Eyes, a 3B model alone got 5
            of 22 expiry checks right, and the app got 22 of 22 once the date logic ran in code. In 2026 I
            interned at ISRO&apos;s U R Rao Satellite Centre and at CMTI, and I&apos;m now looking for AI/ML
            internships.
          </p>
          <dl className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 text-base sm:grid-cols-2">
            <div>
              <dt className="font-medium text-white">Based in</dt>
              <dd className="text-zinc-400">Bengaluru, India</dd>
            </div>
            <div>
              <dt className="font-medium text-white">Focus</dt>
              <dd className="text-zinc-400">LLMs, speech, computer vision, evaluation</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
