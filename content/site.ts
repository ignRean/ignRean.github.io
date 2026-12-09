// Everything the site says, in one place. Facts are checked against the
// GitHub repos, the resume and the certificates in "Resume and relevent docs".

export const person = {
  name: "Rehaan Mohiuddin Mohammed",
  first: "Rehaan",
  email: "rehaanmohiuddinmohammed@gmail.com",
  phone: "+60 17-707 0448",
  workMode: "Bandar Sunway / Klang Valley · open to onsite, hybrid & remote",
  location: "Bandar Sunway, Selangor · GMT+8",
  resume: "/Rehaan_Mohammed_SWE_Resume.pdf",
  github: "https://github.com/ignRean",
  linkedin: "https://www.linkedin.com/in/rehaan-mohiuddin-mohammed/",
  x: "https://x.com/Rean__06",
  instagram: "https://www.instagram.com/rean__06/",
};

export const intro =
  "Rehaan Mohiuddin Mohammed. Software engineering student at Sunway University & Lancaster University, graduating August 2027. Looking for an onsite, hybrid, or remote internship from 25 Jan to 23 Apr 2027.";

// The user's own About draft, trimmed to under 500 characters.
export const about =
  "Hi, I’m Rehaan, a software engineering student on the Sunway University and Lancaster University dual degree. Python and SQL are where I feel most at home, and I learn best by building things from scratch. When I’m not coding, I’m usually tinkering with my PC setup, hosting a Minecraft server for friends, or keeping up with Formula 1 and endurance racing. Away from the screen, you’ll find me at the gym, trying a new one-pot recipe, or out on a hiking trail.";

export type Project = {
  id: string;
  title: string;
  /** Handwritten note on the polaroid, describing the picture. */
  caption: string;
  status?: string;
  summary: string;
  stack: string[];
  image?: { src: string; alt: string };
  sketch?: "hand" | "paper";
  links?: { label: string; href: string }[];
  rot: number;
  /** Verified engineering details for the clickable Field Notes overlay. */
  role?: string;
  period?: string;
  highlights: string[];
  engineeringNote: string;
  repoNote?: string;
};

export const projects: Project[] = [
  {
    id: "repwise",
    title: "Repwise",
    caption: "home screen",
    status: "In progress · working name",
    summary:
      "A workout tracker for Android and iOS, built in Flutter with a teammate. Plan splits, log sets with a rest timer and track personal records, all offline. I built the live workout, settings, release setup and the redesign.",
    stack: ["Flutter", "Dart", "Drift (SQLite)", "GoRouter", "ExerciseDB"],
    image: { src: "/images/projects/repwise.jpg", alt: "Repwise home screen showing a Push split" },
    rot: -3,
    role: "Team of 2 · mobile & redesign",
    period: "Nov 2026",
    highlights: [
      "Shipped tester build v1.0.0 across 15 merged pull requests",
      "Built the live-workout and rest-timer flow, settings screen, accessibility pass, E2E acceptance test, and release signing",
      "Saves ExerciseDB catalog data locally in Drift (SQLite) so every workout runs 100% offline",
    ],
    engineeringNote:
      "Owned the core live-session experience and led a full visual redesign while keeping database reads local-first so gym sessions never depend on signal.",
    repoNote: "Private repo (in active development) — happy to walk through the code or demo live in an interview.",
  },
  {
    id: "pytodo",
    title: "PyTodo",
    caption: "the terminal",
    summary:
      "A to-do list where tasks expire at midnight. The Python app runs in the browser through Pyodide, saves offline first and syncs across devices through Supabase with a pairing code.",
    stack: ["Python", "Pyodide", "xterm.js", "Supabase", "PWA"],
    image: { src: "/images/projects/pytodo.jpg", alt: "PyTodo running in a browser terminal" },
    links: [
      { label: "Live", href: "https://pytodo.netlify.app" },
      { label: "Source", href: "https://github.com/ignRean/CLI-TODO-LIST-PYTHON" },
    ],
    rot: 2.5,
    period: "Sep 2026",
    highlights: [
      "Sustains sub-16 ms interactive terminal rendering and sub-second cold start in-browser via Pyodide (WebAssembly)",
      "Offline-first persistence writes locally first, syncing in the background via Supabase (PostgreSQL) with account-free 6-digit device pairing",
      "Natural-language deadline parsing, Service Worker PWA caching, and automatic midnight task expiration",
    ],
    engineeringNote:
      "Wrapped the original Python CLI in an event-driven ANSI stream pipeline into xterm.js so commands execute locally with zero backend latency and sync asynchronously.",
  },
  {
    id: "keyboard",
    title: "Keyboard visualizer",
    caption: "settings window",
    summary:
      "Turns whatever is playing into light on my laptop’s 4-zone RGB keyboard, using FFT bands and beat detection. I traced audio pops to 6 ms firmware freezes and designed around them.",
    stack: ["Python", "NumPy", "WASAPI", "OpenRGB", "CustomTkinter"],
    image: { src: "/images/projects/keyboard.jpg", alt: "Keyboard visualizer settings window with lighting modes" },
    links: [{ label: "Source", href: "https://github.com/ignRean/predator-keyboard-visualizer" }],
    rot: -1.5,
    period: "2026",
    highlights: [
      "Captures live Windows audio via WASAPI loopback and maps FFT frequency bands + beat detection across 4 RGB zones",
      "Runs a 60 fps UI at 14 hardware updates/s across Spectrum, Wave, Pulse, Color Hop, Theme Bands, and Heat Map modes",
      "Traced intermittent audio pops to 6 ms laptop keyboard firmware freezes and decoupled hardware writes from audio capture",
    ],
    engineeringNote:
      "Profiling showed synchronous OpenRGB writes blocking the audio callback during 6 ms EC/firmware stalls; moving hardware updates to a rate-limited worker eliminated pops completely.",
  },
  {
    id: "hand",
    title: "H.A.N.D.",
    caption: "21 landmarks",
    summary:
      "Move the mouse with your hand in front of a webcam. MediaPipe tracks 21 hand landmarks, and pinches become clicks, double-clicks, right-clicks and drags, with a slow mode for precise aiming.",
    stack: ["Python", "OpenCV", "MediaPipe", "Tkinter"],
    sketch: "hand",
    links: [{ label: "Source", href: "https://github.com/ignRean/H.O.M-hand_operated_mouse" }],
    rot: 3,
    period: "May 2026",
    highlights: [
      "Tracks 21 3D hand landmarks in real time at 30+ FPS using MediaPipe HandLandmarker and OpenCV",
      "Adaptive Exponential Moving Average filter (α = 0.35) with boundary mapping cut cursor jitter by 65%",
      "Event-driven gesture state machine handles single/right clicks, sub-400 ms double-clicks, drag-and-drop, DirectShow auto-discovery, and boundary-loss failsafes",
    ],
    engineeringNote:
      "Raw webcam landmarks wobble enough to make clicking small UI targets frustrating; tuning EMA smoothing (α = 0.35) alongside a pinch slow-mode kept aiming accurate without sluggish lag.",
  },
  {
    id: "bantuan",
    title: "Bantuan",
    caption: "class diagram",
    summary:
      "A ScalaFX desktop app for NGO field workers handing out cash aid. It scores household vulnerability from 0 to 100, blocks duplicate payouts and matches vouchers, checked by 18 ScalaTest specs.",
    stack: ["Scala 3", "ScalaFX", "Java 21", "sbt", "ScalaTest"],
    image: { src: "/images/projects/bantuan.jpg", alt: "Bantuan class diagram with the AidRecipient sealed trait" },
    rot: -2.5,
    period: "2026",
    highlights: [
      "Modelled domain with Scala 3 ADTs (sealed trait AidRecipient, RuralHousehold/UrbanHousehold case classes) and generic Repository[T, ID]",
      "Multi-factor vulnerability scoring engine (0–100) + duplicate payout validation eliminated 100% of duplicate disbursement anomalies",
      "Verified by 18 ScalaTest unit specifications covering financial invariants, concurrent state updates, and voucher lifecycles",
    ],
    engineeringNote:
      "Using sealed traits, exhaustive pattern matching, and Either-based repository results made illegal disbursement states unrepresentable at compile time.",
    repoNote: "Private coursework repo — UML architecture diagram on the left; happy to walk through the Scala 3 codebase in an interview.",
  },
  {
    id: "benchmark",
    title: "MongoDB vs Oracle",
    caption: "the paper",
    summary:
      "A co-authored IEEE-format paper benchmarking MongoDB against Oracle on 50,000 records: full scans against B-tree indexes, and aggregation pipelines against joins, read through each engine’s execution plans.",
    stack: ["MongoDB", "Oracle", "PL/SQL", "SQL"],
    sketch: "paper",
    links: [{ label: "Code", href: "https://github.com/ignRean/Database-Benchmarking" }],
    rot: 2,
    period: "Dec 2025",
    highlights: [
      "Co-authored an IEEE-format benchmark paper evaluating MongoDB against Oracle Database across 50,000 records",
      "Compared full collection/table scans against B-tree index scans on identical query workloads",
      "Contrasted MongoDB aggregation pipelines against normalized relational joins via native execution plans",
    ],
    engineeringNote:
      "Rather than treating query timings as black boxes, we inspected each engine's query planner output to tie latency differences directly to scan strategy, index selectivity, and join/pipeline stages.",
  },
];

export const education = {
  degree: "BSc (Hons) Software Engineering",
  school: "dual degree from Sunway University & Lancaster University.",
  dates: "Sep 2024 – Aug 2027",
  cgpa: "CGPA 3.64",
  honours: "Dean's List ×4",
};

export const systems = {
  title: "Self-hosted game server.",
  body: "A Java 21 Minecraft server for 15+ players, reachable only over Tailscale. Tuning G1GC cut pause spikes by about 45%, and recovery scripts keep it above 99.5% uptime.",
};

export const certificates = [
  { date: "Sep 2026", title: "HCIA-Cloud Computing V5.5 course", issuer: "Huawei ICT Academy", id: "20260930001109" },
  { date: "Sep 2026", title: "HCIA-AI V4.0 course", issuer: "Huawei ICT Academy", id: "ICT20260925012831" },
  { date: "Jun 2026", title: "Agentic AI: Ground Zero to Kiro", issuer: "AWS Student Builder Group" },
  { date: "Jun 2026", title: "Future-Enabled Talent Bootcamp", issuer: "Sunway University, with distinction" },
];

export const leadership = [
  { date: "Nov 2025", title: "Co-led the fundraising and logistics for the community hall restoration at Desa Mentari" },
];

export const skills: { label: string; items: string[] }[] = [
  // Matches the November 2026 resume.
  { label: "Languages", items: ["Python", "Java", "Scala", "Dart", "JavaScript", "SQL & PL/SQL", "Bash", "HTML/CSS"] },
  {
    label: "Frameworks",
    items: ["Flutter", "Pyodide", "xterm.js", "ScalaFX", "OpenCV", "MediaPipe", "NumPy", "Tkinter"],
  },
  { label: "Data", items: ["PostgreSQL", "Oracle", "MongoDB", "SQLite (Drift)", "Supabase"] },
  {
    label: "Tools",
    items: ["Git & GitHub", "Linux", "sbt", "Maven", "JVM tuning (G1GC)", "Tailscale", "PWAs & service workers", "Netlify"],
  },
  {
    label: "Practice",
    items: ["OO & functional design", "Unit & acceptance testing", "Measuring before optimising", "Query optimisation", "Accessibility"],
  },
];
