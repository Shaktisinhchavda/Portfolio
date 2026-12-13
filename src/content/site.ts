// Single source of truth for all copy on the site.
// House rule: no em or en dashes in visible text. Use hyphens, commas or periods.

export const profile = {
  name: "Shaktisinh Chavda",
  short: "Shaktisinh",
  role: "AI Product Engineer",
  headline: "I build AI that listens, acts, and gets measured.",
  sub: "Voice agents, agentic enterprise software, RL-tuned models. Now building Right Hand, an AI chief of staff, at SaarthiOS.",
  email: "connectshaktisinh@gmail.com",
  location: "Ahmedabad, India",
  links: {
    github: "https://github.com/Shaktisinhchavda",
    linkedin: "https://www.linkedin.com/in/connectshaktisinh/",
    kaggle: "https://www.kaggle.com/shaktisinhchavda",
  },
  resume: "/Shaktisinh_Chavda_Resume.pdf",
  status: "Shipping Right Hand at SaarthiOS",
  timezone: "Asia/Kolkata",
};

// Sections, in page order. Used by the command menu.
export const spans = [
  { id: "top", label: "Top", op: "index" },
  { id: "about", label: "About", op: "intro" },
  { id: "now", label: "Now", op: "right hand" },
  { id: "flagship", label: "Research", op: "grpo rl" },
  { id: "work", label: "Work", op: "projects" },
  { id: "experience", label: "Experience", op: "log history" },
  { id: "contact", label: "Contact", op: "email" },
] as const;

export type Role = {
  id: string;
  company: string;
  companyUrl?: string;
  title: string;
  start: string; // display
  end: string;
  mode: string;
  blurb: string;
  points: string[];
  stack: string[];
  current?: boolean;
};

// Newest first.
export const roles: Role[] = [
  {
    id: "saarthios",
    company: "SaarthiOS",
    title: "AI Product Engineer",
    start: "Sep 2026",
    end: "Present",
    mode: "Full-time, remote",
    current: true,
    blurb: "Building Right Hand, an AI chief of staff that turns a company's mailboxes into a working desk. Also part of the team shipping AI products for Indian businesses.",
    points: [
      "Built Ask, the desk's agentic RAG: hybrid search over pgvector, full-text and trigram indexes, driven by a tool-using agent, with every citation checked against what was actually read.",
      "Made the AI co-workers dynamic. The Tracker assigns each task to a co-worker on the desk's roster, and when work fits none, a new one joins with its own job description and SOP. Co-workers can ask the reader a question and resume from the answer.",
      "Rewrote how next moves are written: decide who acts first, read the whole matter instead of the newest thread, and send back any move that messages the wrong person. Checked against a review of real matters.",
      "Got every desk running on a self-hosted open-weight model alongside hosted ones, and fixed the checks that testing it exposed.",
      "Built the Google Workspace side of SaarthiOS Connect: per-app read-only or approve-to-change access, and managing or revoking it later.",
    ],
    stack: ["Agents", "Agentic RAG", "pgvector", "FastAPI", "Claude", "Gemini", "Qwen", "Cloud Run"],
  },
  {
    id: "salesagents",
    company: "SalesAgents AI",
    companyUrl: "https://www.salesagents.ai/",
    title: "AI/ML Intern",
    start: "Aug 2026",
    end: "Sep 2026",
    mode: "Remote",
    blurb:
      "Mumbai startup running multilingual voice agents that make sales calls and qualify leads in English, Hindi and Hinglish.",
    points: [
      "Worked across the real-time voice stack: speech-to-text in, voice activity detection and turn-taking, the LLM action layer, then text-to-speech out.",
      "Wrote and iterated prompts for the separate model nodes that run behind every call, each scoped to one job: turn detection, the main conversation and action prompt, and post-call analysis.",
      "Tuned the conversation prompt to follow sales scripts, handle objections and keep replies short enough to sound natural when spoken.",
      "Shaped post-call analysis prompts that turn raw transcripts into structured fields a sales team can act on.",
    ],
    stack: ["Voice agents", "STT / TTS", "VAD", "Prompt engineering"],
  },
  {
    id: "ambiguity",
    company: "Ambiguity Labs",
    title: "AI Research Intern",
    start: "Jun 2026",
    end: "Aug 2026",
    mode: "Remote",
    blurb: "Benchmark tasks for evaluating frontier AI systems.",
    points: [
      "Authored benchmark tasks with clear instructions and measurable pass/fail criteria.",
      "Reviewed other contributors' tasks for unclear requirements, wrong reference results, uneven difficulty and gaps in grading.",
    ],
    stack: ["AI evaluation", "Benchmark design"],
  },
];

export const education = {
  degree: "B.Tech, Artificial Intelligence & Machine Learning",
  school: "L.D. College of Engineering, Ahmedabad",
  years: "2023 - 2027",
  cgpa: "7.9 / 10",
};

export const stack: { group: string; items: string[] }[] = [
  { group: "Models", items: ["PyTorch", "HF Transformers", "TRL", "LoRA / QLoRA", "GRPO", "SFT", "TensorFlow", "scikit-learn", "OpenCV"] },
  { group: "Agents", items: ["LangGraph", "LangChain", "CrewAI", "Google ADK", "MCP", "Tool calling", "RAG", "Evals"] },
  { group: "Voice", items: ["STT", "VAD", "Turn-taking", "TTS", "Prompt nodes", "Post-call analysis"] },
  { group: "Ship", items: ["Python", "TypeScript", "FastAPI", "Next.js", "Playwright", "Docker", "PostgreSQL", "pgvector", "FAISS", "ChromaDB", "Neo4j", "Ollama"] },
];

// Smaller builds that live on GitHub, shown as a compact index.
export const more: { name: string; line: string; tags: string[]; repo: string; live?: string }[] = [
  {
    name: "memory-mcp",
    line: "Local-first MCP server that turns notes, files and code activity into semantic context and a knowledge graph any agent can query.",
    tags: ["MCP", "ChromaDB", "Neo4j", "Docker"],
    repo: "https://github.com/Shaktisinhchavda/memory-mcp",
  },
];

// Right Hand. Product-level only: no client names, no internal numbers.
export const rightHand = {
  name: "Right Hand",
  org: "SaarthiOS",
  role: "AI Product Engineer",
  headline: "A hundred emails in. A handful of decisions out.",
  line: "Right Hand is an AI chief of staff for executives. It reads the company's mail and attachments, keeps a brief, an obligations tracker and a company wiki, and hands back only what needs their call.",
  built: [
    { k: "Ask", v: "Agentic RAG over the whole desk. Every citation checked against what was read." },
    { k: "AI co-workers", v: "Formed from the desk's own tasks, each with a job description and SOP." },
    { k: "Next moves", v: "Who acts first, read across every open thread, wrong-recipient moves sent back." },
    { k: "Open models", v: "Desks run on a self-hosted model as well as hosted ones." },
    { k: "Connect", v: "Google Workspace sign-in with per-app read or change access." },
  ],
};

export const flagship = {
  name: "Browser agent, trained with RL",
  repo: "https://github.com/Shaktisinhchavda/browser-agent-rl",
  pitch:
    "Qwen2.5-0.5B learns to operate a live web page from the accessibility tree, with rewards instead of demonstrations. I started from Liquid4All's browser-control example, which needs vLLM and cloud GPUs, and rebuilt it to train on a single 4 GB GPU.",
  changes: [
    "Swapped the multi-step vLLM rollout for a reward function that executes each sampled action in a real BrowserGym environment.",
    "Added a reward ladder so GRPO gets signal before the policy has ever succeeded: format first, then a valid action, then a real click that wins.",
    "Added an SFT warmup on 50 auto-labelled environment resets, merged into the base before GRPO adds a fresh LoRA.",
    "Wrapped BrowserGym in its own FastAPI container, with every Playwright call routed through one worker thread, so the trainer talks to the browser over plain HTTP.",
  ],
  facts: [
    { k: "Policy", v: "Qwen2.5-0.5B-Instruct, LoRA r8 / a16" },
    { k: "Hardware", v: "One 4 GB VRAM GPU" },
    { k: "SFT warmup", v: "Loss 3.99 to 0.001, about 12 min" },
    { k: "GRPO", v: "4 generations, temp 1.5, 100 steps" },
    { k: "Result", v: "10 of 10 episodes on MiniWoB click-test" },
  ],
  caveat: "click-test is the easiest MiniWoB task. It proves the pipeline, harder tasks are next.",
  stack: ["PyTorch", "HF TRL", "LoRA", "GRPO", "BrowserGym", "Playwright", "FastAPI", "Docker"],
};

export type Project = {
  id: string;
  name: string;
  line: string;
  how: string[];
  decision: string;
  stack: string[];
  repo: string;
  demo?: string;
  credit?: string;
  artifact: "patch" | "agents" | "pipeline" | "grl";
};

export const projects: Project[] = [
  {
    id: "webmorph",
    name: "WebMorph",
    line: "Click any element on any website, say what you want changed, watch it change.",
    how: [
      "Playwright proxies the live page, strips its scripts and injects a bridge that tags every node and talks to the editor over postMessage.",
      "Clicks on SVG paths or tiny spans bubble up to the button or link you actually meant.",
      "Before the model sees an element, SVG path data, data attributes and long class lists are trimmed so the prompt stays small.",
    ],
    decision:
      "The model never rewrites HTML. It returns a small JSON patch of styles, text and attributes. Patches cannot break an SVG or a nested button, cost a fraction of the tokens, and every edit lands in a linear undo history.",
    stack: ["Next.js", "FastAPI", "Playwright", "Gemini", "Ollama", "Zustand"],
    repo: "https://github.com/Shaktisinhchavda/webmorph",
    demo: "https://www.loom.com/share/1d670064aac8491b9cfa64da4ff12e0c",
    artifact: "patch",
  },
  {
    id: "vizdata",
    name: "VizData AI",
    line: "A spreadsheet you talk to, running on a 7B model on your own machine.",
    how: [
      "A Data Manager agent with twelve tools edits the sheet: rows, columns, filters, fills, or a pandas script.",
      "A separate Analyst agent works on a copy of the DataFrame, so asking a question can never change your data.",
      "Every matplotlib figure a script opens is captured and sent back into the chat as an image.",
    ],
    decision:
      "Small local models fall apart on long tool chains. So bulk edits are written as one pandas script instead of fifty add-row calls, and the analyst gets exactly one chart call per answer.",
    stack: ["FastAPI", "CrewAI", "Pandas", "Matplotlib", "Ollama, Qwen 2.5 7B"],
    repo: "https://github.com/Shaktisinhchavda/VizDataAI",
    demo: "https://www.loom.com/share/f0b141467ece49938b04f0dbe13f08c5",
    artifact: "agents",
  },
  {
    id: "reverse",
    name: "Reverse Repo",
    line: "Paste a GitHub URL, get the spec you would hand an AI to rebuild it.",
    how: [
      "One recursive tree call maps the whole repo, then key files load through a five-worker async queue.",
      "Forty framework signatures and 15 file buckets classify the stack and layout without a model.",
      "Architecture checks catch monorepos, App vs Pages Router, REST APIs and middleware.",
    ],
    decision:
      "Structure is read by deterministic heuristics first, so the LLM only sees a compact summary. It stays cheap, and with no API key at all it still writes a usable spec from a template.",
    stack: ["FastAPI", "HTTPX", "Gemini Flash-Lite", "Vite"],
    repo: "https://github.com/Shaktisinhchavda/Reverse-repo",
    demo: "https://www.loom.com/share/c8e1669e52204cf78296203be7317db3",
    artifact: "pipeline",
  },
  {
    id: "dfd",
    name: "Deepfake detection, domain-adversarial",
    line: "A face detector trained to ignore which GAN made the fake, so it holds up on generators it has never seen.",
    how: [
      "ResNet50 backbone into a shared 256-d embedding, with two heads on top.",
      "A label head decides real or fake. A domain head guesses the source: FFHQ, StyleGAN2 or StyleGAN3.",
      "A gradient reversal layer sits before the domain head, so the backbone is rewarded for features that hide the generator.",
    ],
    decision:
      "Detectors usually memorise one generator's artefacts. Training against the domain head pushes the shared features toward what all fakes have in common.",
    stack: ["TensorFlow", "Keras", "ResNet50", "TFRecords"],
    repo: "https://github.com/priyank766/DFD-Research",
    credit: "Research with Priyank Patel",
    artifact: "grl",
  },
];
