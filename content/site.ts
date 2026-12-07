// Everything the site says, in one place. Facts are checked against the
// GitHub repos, the resume and the certificates in "Resume and relevent docs".

export const person = {
  name: "Rehaan Mohiuddin Mohammed",
  first: "Rehaan",
  email: "rehaanmohiuddinmohammed@gmail.com",
  location: "Bandar Sunway, Selangor · GMT+8",
  resume: "/Rehaan_Mohammed_SWE_Resume.pdf",
  github: "https://github.com/ignRean",
  linkedin: "https://www.linkedin.com/in/rehaan-mohiuddin-mohammed-a8b16533a/",
  x: "https://x.com/Rean__06",
  instagram: "https://www.instagram.com/rean__06/",
};

export const intro =
  "Rehaan Mohiuddin Mohammed. Software engineering student at Sunway University & Lancaster University, graduating August 2027. Looking for an internship from 25 Jan to 23 Apr 2027.";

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
  },
  {
    id: "pytodo",
    title: "PyTodo",
    caption: "the terminal",
    summary:
      "A to-do list where tasks expire at midnight. The Python app runs in the browser through Pyodide, saves offline first and syncs across devices through Supabase with a pairing code.",
    stack: ["Python", "Pyodide", "xterm.js", "Supabase", "PWA"],
    image: { src: "/images/projects/pytodo.jpg", alt: "PyTodo running in a browser terminal" },
    links: [{ label: "Live", href: "https://pytodo.netlify.app" }],
    rot: 2.5,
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
