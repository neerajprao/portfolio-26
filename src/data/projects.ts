// Every claim below was checked against each project's code and saved results (not its
// README). Source files are noted next to each claim so they can be re-checked.

export type VideoMedia = {
  kind: "video";
  src: string;
  poster: string;
  width: number;
  height: number;
  caption: string;
};

export type ImageMedia = {
  kind: "image";
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type DiagramMedia = {
  kind: "diagram";
  label: string;
  steps: { title: string; detail: string }[];
  caption: string;
};

export type ChartRow = {
  label: string;
  series: "base" | "lora" | "qlora";
  value: number; // percent
  lo: number; // 95% CI, percent
  hi: number;
  display: string; // as rounded in the repo's final_summary.json
};

export type ChartMedia = {
  kind: "chart";
  title: string;
  panels: { title: string; n: number; rows: ChartRow[] }[];
  caption: string;
};

export type Media = VideoMedia | ImageMedia | DiagramMedia | ChartMedia;

export type Project = {
  id: string;
  title: string;
  badge?: string;
  team?: string;
  // A short disclaimer shown under the title.
  notice?: string;
  problem: string;
  built: string;
  resultsLabel?: string;
  results: { headline: string; note?: string }[];
  stack: string[];
  repo: string;
  links?: { label: string; href: string; note?: string }[];
  media: Media[];
};

export const projects: Project[] = [
  {
    id: "helping-eyes",
    title: "Helping Eyes",
    // Team of 3: presentation/Final/HelpingEyes_Presentation.pdf and the project report
    // list Neeraj P Rao, Parveen and Misha.
    team: "Co-developed in a team of 3",
    // README "Problem Statement": cost, dedicated hardware, reading the whole label aloud.
    problem:
      "Reading aids for blind and low-vision people are expensive, need special hardware, and read a whole label aloud when the user wants one detail.",
    // helping_eyes/server.py: FastAPI app with a /ws/live WebSocket for camera frames.
    // vision.py: OpenCV live guidance, photo clean-up and Apple Vision OCR
    // (VNRecognizeTextRequest). assistant.py: Gemini (default) or qwen2.5:3b-instruct
    // through Ollama, answering only from the captured text. Book mode in vision.py.
    built:
      "A voice-first web app for reading labels, documents and books. It talks the user into framing the text (“Move closer”, “Glare on the right”), captures it, and answers spoken questions from the captured text only. Apple Vision reads the text on a Mac; Gemini or a local Qwen 2.5 3B answers. Book mode detects page turns and reads both pages in order.",
    results: [
      {
        // eval/results/photo_eval_summary.json: app_capture key_line_accuracy 0.9051,
        // tesseract 0.5923, 164 photos.
        headline: "90.5% of key text lines read correctly on 164 real photos (Tesseract: 59.2%).",
        // The same file says the reference is "Claude's reading of each photo";
        // markdown/eval/eval_results.md calls it "not a typed ground truth".
        note: "Scored against an AI model's reading of each photo, not a hand-checked transcript.",
      },
      {
        // eval/results/expiry.json: app_qwen3b 22/22; llm_only_qwen3b 5/22 (the app's
        // prompt kept). With a neutral prompt Qwen alone scored 1/22 (llm_fair_qwen3b).
        headline:
          "Expiry checks: 22/22 after moving the date logic into code, vs 5/22 for Qwen 2.5 3B alone.",
        note: "22 label texts written in the date formats found on real packs.",
      },
    ],
    stack: ["FastAPI", "WebSocket", "OpenCV", "Apple Vision OCR", "Gemini", "Qwen 2.5 3B (Ollama)"],
    repo: "https://github.com/neerajprao/Helping_Eyes",
    media: [
      {
        kind: "image",
        src: "/projects/he-book-mode.webp",
        alt: "Helping Eyes book mode on an open two-page spread: a red border around the book, a yellow line on the spine, numbered text blocks 1 to 18 in reading order, and the line being read highlighted.",
        width: 1280,
        height: 1000,
        caption: "Book mode: book outline, spine and reading order across both pages.",
      },
      {
        kind: "image",
        src: "/projects/he-medicine-strip.webp",
        alt: "Helping Eyes in a browser: a photo of a Dapagliflozin 10 mg tablet strip on the left; on the right, the question 'What is the strength of these tablets?' and the answer 'The strength of these tablets is 10 milligrams.'",
        width: 1280,
        height: 1000,
        caption: "Answering a spoken question about a tablet strip: “What is the strength of these tablets?”",
      },
    ],
  },
  {
    id: "soulsync",
    title: "SoulSync: Voice AI Companion",
    notice: "Student demo. Not a therapist or a medical device.",
    problem:
      "A text chatbot can't hear how something was said, and it forgets what you told it last time.",
    // soulsync/stt.py (Whisper), emotion.py (fine-tuned Wav2Vec2, ONNX INT8 in the cloud
    // build), memory.py (ChromaDB), chat.py (LLM stream; safety.is_crisis() skips the LLM
    // and returns safety.CRISIS_MESSAGE with the Tele-MANAS helpline).
    built:
      "A voice companion that transcribes speech with Whisper, estimates emotion from tone of voice with a fine-tuned Wav2Vec2 model, recalls relevant moments from earlier conversations, and streams a short reply. Crisis language skips the LLM and shows a fixed helpline message.",
    results: [
      {
        // eval/results/emotion_test.json: macro_f1 0.7107, 14 test speakers, classes
        // happy/sad/angry/neutral/anxious; speaker-independent split (splits.json).
        headline: "71.1% macro-F1 across 5 emotions on 14 speakers the model never trained on.",
        note: "Acted speech from CREMA-D, RAVDESS and SAVEE.",
      },
      {
        // eval/results/onnx_benchmark.json via RESULTS.md: PyTorch FP32 378.3 MB, 71.1%
        // macro-F1; ONNX INT8 122.1 MB, 71.4%. (The 89.5% ensemble figure is not used:
        // RESULTS.md says it is optimistic.)
        headline: "INT8 export cut the model from 378 MB to 122 MB with no macro-F1 loss.",
      },
    ],
    stack: ["PyTorch", "Wav2Vec2", "ONNX", "FastAPI", "ChromaDB", "Whisper"],
    repo: "https://github.com/neerajprao/Ai_therapist",
    // Tested 23 Dec 2026: /health ok; a spoken clip was transcribed and answered.
    links: [
      {
        label: "Live demo",
        href: "https://soulsync-wovw.onrender.com",
        note: "May take a minute to wake up.",
      },
    ],
    media: [
      {
        kind: "video",
        src: "/projects/soulsync-demo.mp4",
        poster: "/projects/soulsync-poster.webp",
        width: 600,
        height: 552,
        caption:
          "Two spoken turns: the transcript and detected tone, then a reply that recalls an earlier conversation. No audio.",
      },
    ],
  },
  {
    id: "qwen-tool-calling",
    title: "Qwen2.5-1.5B fine-tuned for tool calling",
    problem:
      "Small models that fit on a laptop often pick the wrong tool, fill in the wrong arguments, or call a tool when none fits.",
    // README + function_calling_finetune.ipynb: mlx-lm LoRA (bf16) and QLoRA (4-bit),
    // MacBook Pro M3 Pro 18 GB; 12,000 training examples from xlam-function-calling-60k
    // (8% "no tool fits"); test sets of 400 seen / 400 unseen / 200 irrelevance.
    built:
      "Fine-tuned Qwen2.5-1.5B-Instruct with LoRA and QLoRA using Apple MLX on a laptop with 18 GB of memory, on 12,000 function-calling examples. Tested on held-out requests with familiar tools, tools never seen in training, and requests no tool can answer, with 95% confidence intervals.",
    results: [
      {
        // outputs/results/final_summary.json: Base 4-bit zero-shot unseen EM 67.2%,
        // irrelevance 72.0%; Run A (QLoRA) unseen EM 77.5%, irrelevance 100.0%.
        headline:
          "QLoRA vs the untouched 4-bit model: exact match on unseen tools 67.2% → 77.5%; correctly refusing when no tool fits 72% → 100%.",
      },
      {
        // Overlapping 95% CIs for Run A vs Run B (the notebook's QLoRA vs LoRA cell says
        // "statistically tied"); peak memory 5.61 vs
        // 7.75 GB (final_summary.json runs A/B) = 27.7% less.
        headline: "LoRA and QLoRA were statistically tied, and QLoRA used 28% less memory.",
      },
    ],
    stack: ["Apple MLX", "LoRA", "QLoRA", "Hugging Face Datasets", "Python", "Jupyter"],
    repo: "https://github.com/neerajprao/Fine-tuning-Qwen1.5B",
    links: [
      {
        label: "Model on Hugging Face",
        href: "https://huggingface.co/Neerajprao/qwen2.5-1.5b-function-calling-lora",
      },
    ],
    media: [
      {
        kind: "chart",
        title: "Untouched 4-bit model vs fine-tuned",
        // outputs/results/metrics_summary.csv: "Base 4-bit, zero-shot", "Run B: LoRA
        // bf16, 12k" and "Run A: QLoRA 4-bit, 12k"; exact_match on the unseen set and
        // irrelevance_acc on the irrelevance set, with their _lo/_hi bootstrap bounds.
        panels: [
          {
            title: "Exact match, unseen tools",
            n: 400,
            rows: [
              { label: "Untouched 4-bit", series: "base", value: 67.25, lo: 62.5, hi: 72.25, display: "67.2%" },
              { label: "LoRA (bf16)", series: "lora", value: 76.5, lo: 72.25, hi: 80.75, display: "76.5%" },
              { label: "QLoRA (4-bit)", series: "qlora", value: 77.5, lo: 73.75, hi: 81.75, display: "77.5%" },
            ],
          },
          {
            title: "Correctly refusing when no tool fits",
            n: 200,
            rows: [
              { label: "Untouched 4-bit", series: "base", value: 72, lo: 65, hi: 78, display: "72%" },
              { label: "LoRA (bf16)", series: "lora", value: 99, lo: 97.5, hi: 100, display: "99%" },
              { label: "QLoRA (4-bit)", series: "qlora", value: 100, lo: 100, hi: 100, display: "100%" },
            ],
          },
        ],
        caption:
          "Thin lines show 95% confidence intervals. Data: outputs/results/metrics_summary.csv.",
      },
    ],
  },
  {
    id: "legallens",
    title: "LegalLens",
    badge: "In progress",
    notice: "Not legal advice.",
    problem:
      "Before seeing a lawyer, it is hard to sort the facts, evidence and relevant law of an Indian criminal-law matter on your own.",
    // backend/app/agents/: 10 agents (fact_extraction, dynamic_interview,
    // legal_classification, law_retrieval, claim_synthesis, evidence_gap_analysis,
    // legal_strategy, devils_advocate, question_preparation, document_generation) run by
    // orchestrator.py. data/raw/criminal-law: 13 PDFs. README says 2,761 section chunks; a
    // fresh ingest on 23 Dec 2026 produced 2,759, so the page says "over 2,700".
    // config.py: Ollama, qwen2.5:7b-instruct.
    built:
      "Ten agents, run by one hand-coded orchestrator, interview the user, tag each statement as fact, assumption, opinion or allegation, link evidence to claims and draft documents. Law retrieval searches 13 Indian statute PDFs (over 2,700 sections) in ChromaDB. It runs on a local model through Ollama.",
    resultsLabel: "Highlight",
    results: [
      {
        // orchestrator.py _bind_citations(): citations not among the retrieved chunk_ids
        // are stripped and reported as dropped.
        headline:
          "The orchestrator removes any citation an agent lists that wasn't actually retrieved for the case.",
      },
    ],
    stack: ["FastAPI", "React", "TypeScript", "ChromaDB", "SQLite", "Ollama"],
    repo: "https://github.com/neerajprao/LegalLens",
    media: [
      // Screenshots taken 23 Dec 2026 from a fresh clone run locally (qwen2.5:7b-instruct
      // via Ollama) with a made-up case.
      {
        kind: "image",
        src: "/projects/legallens-interview.webp",
        alt: "LegalLens interview screen with a 'not legal advice' banner: the user describes a made-up phone snatching at a Bengaluru bus stop, the app notes 4 statements and 1 event, then asks whether the person had a weapon and explains why it is asking.",
        width: 1064,
        height: 744,
        caption: "Interview with a made-up case: the next question comes with its reason.",
      },
      {
        kind: "image",
        src: "/projects/legallens-retrieval.webp",
        alt: "LegalLens classification panel: candidate categories Theft (high) and Robbery (medium), followed by retrieved provisions BNS 2023 section 305 and IPC 1860 section 378, each with a link to its page in the source PDF.",
        width: 1064,
        height: 760,
        caption: "Candidate offences, then statute sections retrieved from the source PDFs, each linked to its page.",
      },
    ],
  },
];

// Older projects, one line each. Claims checked in Part 1 against each repo's code.
export const earlierProjects: { title: string; summary: string; repo: string }[] = [
  {
    title: "Fire Suppression System",
    // code/fire_tracking.py, code/fireuno.ino. Demo videos use fire images on a phone.
    summary:
      "YOLOv5 spots fire in a webcam feed and an Arduino aims a servo-driven water nozzle at it, switching the pump on near the centre.",
    repo: "https://github.com/neerajprao/Fire-Suppression-System",
  },
  {
    title: "Drone Simulation",
    // atrd_ws: rgbd_odometry + rtabmap, YOLOv8 node, scripted waypoint patrol via
    // /gazebo/set_entity_state (no flight controller).
    summary:
      "ROS 2 and Gazebo simulation with RTAB-Map SLAM from an RGB-D camera and YOLOv8 detection on a drone moved along a scripted patrol.",
    repo: "https://github.com/neerajprao/atrd_ws",
  },
  {
    title: "Churn Prediction",
    // results/BankChurn_Eval_Results.xlsx: LightGBM 0.868422 in 0.514 s, best accuracy
    // and lowest execution time of the 8 models.
    summary:
      "Compared 8 models on 165,034 bank customers; LightGBM was the most accurate (86.8%) and the fastest (0.5 s execution time).",
    repo: "https://github.com/neerajprao/Churn_Prediction",
  },
  {
    title: "IoT Inventory Monitor",
    // ESP32 (HX711, DHT11, MQ2) -> Flask + SQLite; Twilio SMS for low stock, >35 °C,
    // >80% humidity (gas SMS is commented out).
    summary:
      "ESP32 with load-cell, temperature and humidity sensors feeding a Flask dashboard that texts an alert when stock runs low or storage gets too hot or humid.",
    repo: "https://github.com/neerajprao/Smart-inventory-management-with-dynamic-pricing",
  },
  {
    title: "Medicine Pack QR Detection",
    summary:
      "YOLOv8 model that finds every QR code on a medicine pack, with training, evaluation and JSON output of the detections.",
    repo: "https://github.com/neerajprao/1P-QR-code-detection",
  },
  {
    title: "Text Summarizer",
    summary: "Flask web app that takes a paragraph and returns a short summary.",
    // The repo name is spelled "Summerizer".
    repo: "https://github.com/neerajprao/Text-Summerizer",
  },
  {
    title: "Sentiment Analyzer",
    summary:
      "Flask web app that uses a pre-trained BERT model to label text positive, negative or neutral, with a confidence score.",
    repo: "https://github.com/neerajprao/Sentiment-Analyzer",
  },
  {
    title: "Gym Logger",
    summary: "iOS app for logging gym workouts, written in Swift.",
    repo: "https://github.com/neerajprao/Gym-logger",
  },
];
