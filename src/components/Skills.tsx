// Each skill is backed by code in one of the public repos (checked Dec 2026):
// Helping_Eyes, Ai_therapist (SoulSync), Fine-tuning-Qwen1.5B, LegalLens, plus the
// earlier projects for the last group. Internship tools are not listed because that
// code is not public.
// Removed for lack of evidence in the repos: NLTK, Unreal Engine 5, AirSim.
// Dropped to keep the list focused: Roboflow, TabNet, Twilio, HTML/CSS, Linux and the
// generic filler from the old site (Logic, Tracking, Analytics, Frontend, Backend, ...).
const groups = [
  {
    name: "LLMs and speech",
    items: [
      "Ollama",
      "Qwen 2.5",
      "Gemini API",
      "LoRA / QLoRA",
      "Apple MLX",
      "Hugging Face Transformers",
      "Wav2Vec2",
      "Whisper",
      "ChromaDB (RAG)",
    ],
  },
  {
    name: "ML and vision",
    items: [
      "PyTorch",
      "ONNX Runtime",
      "OpenCV",
      "Apple Vision OCR",
      "scikit-learn",
      "LightGBM",
      "XGBoost",
      "YOLOv5 / YOLOv8",
      "pandas",
    ],
  },
  {
    name: "Backend and tools",
    items: [
      "FastAPI",
      "WebSocket",
      "React",
      "SQLite",
      "Docker",
      "pytest",
      "GitHub Actions",
      "Git",
      "Jupyter",
    ],
  },
  {
    name: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "C++ (Arduino)"],
  },
  {
    name: "Robotics and hardware",
    items: ["ROS 2", "Gazebo", "RTAB-Map SLAM", "Arduino", "ESP32"],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-b border-white/10 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="skills-heading" className="text-4xl font-bold tracking-tight md:text-5xl">
          Skills
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
