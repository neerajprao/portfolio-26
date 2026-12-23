// Each skill is backed by code in one of the public repos (checked Dec 2026).
// Removed for lack of evidence in the repos: NLTK, Unreal Engine 5, AirSim.
// Removed as filler: Logic, Tracking, Interactivity, Analytics, Frontend, Backend,
// Automation, Deployment, Preprocessing, ML, Database, UI/UX, IoT.
const groups = [
  {
    name: "Languages",
    items: ["Python", "C++ (Arduino)", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    name: "ML / CV",
    items: [
      "PyTorch",
      "YOLOv5",
      "YOLOv8 (Ultralytics)",
      "OpenCV",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "TabNet",
      "Hugging Face Transformers",
      "pandas",
      "Roboflow",
    ],
  },
  {
    name: "Robotics / Hardware",
    items: [
      "ROS 2 Humble",
      "Gazebo",
      "RTAB-Map SLAM",
      "RViz2",
      "Arduino",
      "ESP32",
      "Servos and relays",
      "HX711, DHT11, MQ2 sensors",
    ],
  },
  {
    name: "Tools",
    items: ["Git", "GitHub", "Linux", "Flask", "SQLite", "Twilio API", "Jupyter"],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-b border-white/10 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="skills-heading" className="text-4xl font-bold tracking-tight md:text-5xl">
          Skills
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <div key={g.name}>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-400">{g.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-sm text-zinc-200"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
