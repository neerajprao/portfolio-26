import SectionHeading from "./SectionHeading";

// Each skill is backed by a public repo (checked Dec 2026):
// Languages: Python, JavaScript (Helping_Eyes web app), TypeScript (LegalLens frontend),
//   Java (Tic-Tac-Toe-game), C++ (Arduino sketches), SQL (IoT database_setup.py),
//   HTML/CSS (Educational-Website, Text-Summerizer, Helping_Eyes).
// LLMs: LoRA/QLoRA, function calling and MLX (Fine-tuning-Qwen1.5B); RAG (LegalLens
//   statute search, SoulSync memory); multi-agent systems (LegalLens's 10 agents);
//   LLM evaluation (eval/ folders in Helping_Eyes, Ai_therapist, the Qwen notebook);
//   Hugging Face (transformers, datasets, Hub); Ollama (Helping_Eyes, SoulSync, LegalLens).
// ML and vision: PyTorch, Wav2Vec2, ONNX Runtime, Whisper (Ai_therapist); scikit-learn
//   (Churn, IoT); OpenCV and OCR (Helping_Eyes); YOLO (Fire-Suppression, atrd_ws).
// Backend and tools: FastAPI, WebSockets (Helping_Eyes, SoulSync, LegalLens); Flask
//   (Churn, IoT); React, SQLite, ChromaDB (LegalLens, SoulSync); Docker and GitHub Actions
//   (Ai_therapist, Helping_Eyes); Linux (atrd_ws ROS 2 workspace, Ubuntu CI); Git.
const rows = [
  {
    name: "Languages",
    dur: "25s",
    dir: "right",
    items: ["Python", "Java", "C++", "JavaScript", "TypeScript", "SQL", "HTML/CSS"],
  },
  {
    name: "LLMs",
    dur: "28s",
    dir: "left",
    items: [
      "LoRA / QLoRA",
      "RAG",
      "Function calling",
      "Multi-agent systems",
      "LLM evaluation",
      "Hugging Face",
      "MLX",
      "Ollama",
    ],
  },
  {
    name: "ML and vision",
    dur: "31s",
    dir: "right",
    items: ["PyTorch", "scikit-learn", "Wav2Vec2", "Whisper", "OpenCV", "OCR", "YOLO", "ONNX Runtime"],
  },
  {
    name: "Backend and tools",
    dur: "34s",
    dir: "left",
    items: [
      "FastAPI",
      "Flask",
      "React",
      "WebSockets",
      "SQLite",
      "ChromaDB",
      "Docker",
      "GitHub Actions",
      "Linux",
      "Git",
    ],
  },
] as const;

// The track holds the set 5 times and the CSS animation moves it by exactly one set
// (20%), so the loop is seamless; 4 copies cover screens up to about 4000px wide.
const COPIES = 5;

const pillClass =
  "pill mr-3 whitespace-nowrap px-5 py-2 text-base font-medium sm:mr-5 sm:px-6 sm:py-3 sm:text-lg";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="overflow-hidden border-b border-white/10 py-20 md:py-28"
    >
      <div className="px-5 md:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading id="skills-heading" first="Technical" rest="skills" />
        </div>
      </div>

      <div className="mt-12 grid gap-4 sm:gap-6">
        {rows.map((row) => (
          <div
            key={row.name}
            className="marquee-row"
            data-dir={row.dir}
            style={{ "--dur": row.dur } as React.CSSProperties}
          >
            <ul className="marquee-track" aria-label={row.name}>
              {Array.from({ length: COPIES }, (_, copy) =>
                row.items.map((skill) => (
                  <li
                    key={`${copy}-${skill}`}
                    // Copies exist only to fill the row while it moves.
                    aria-hidden={copy > 0 ? true : undefined}
                    className={copy > 0 ? `marquee-copy ${pillClass}` : pillClass}
                  >
                    {skill}
                  </li>
                )),
              )}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
