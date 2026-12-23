// Facts: RV University B.Tech CSE, graduating 2027 (from Neeraj). Project facts are
// checked in src/data/projects.ts. 165,034 rows and LightGBM 86.8% / 0.5 s come from
// Churn_Prediction's notebook and results/BankChurn_Eval_Results.xlsx; LightGBM is
// above all four deep models there (TabTransformer 86.5, TabNet 86.3, SAINT 86.1, NODE 83.9).
export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-white/10 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <h2 id="about-heading" className="text-4xl font-bold tracking-tight md:col-span-4 md:text-5xl">
          About
        </h2>
        <div className="space-y-6 text-lg leading-relaxed text-zinc-300 md:col-span-8">
          <p>
            I&apos;m a B.Tech Computer Science student at RV University in Bengaluru, graduating in 2027.
            I like projects where a model&apos;s output has to drive something: my fire tracker uses YOLOv5
            to steer two servos and a water pump through an Arduino, and my drone project runs RTAB-Map
            SLAM and YOLOv8 detection in a ROS 2 simulation. I also test whether the complex option is worth
            it: on 165,034 bank customers, LightGBM was more accurate than four tabular deep learning models
            and ran in 0.5 seconds. I&apos;m looking for internships in computer vision, robotics or applied ML.
          </p>
          <dl className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 text-base sm:grid-cols-2">
            <div>
              <dt className="font-medium text-white">Based in</dt>
              <dd className="text-zinc-400">Bengaluru, India</dd>
            </div>
            <div>
              <dt className="font-medium text-white">Focus</dt>
              <dd className="text-zinc-400">Computer vision, robotics, applied ML</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
