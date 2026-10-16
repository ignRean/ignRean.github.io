# 💼 Rehaan Mohiuddin Mohammed — Software Engineer Portfolio

[![Portfolio Status](https://img.shields.io/badge/Status-Recruiter%20Ready-success?style=flat-square)](https://ignrean.github.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Dual Degree](https://img.shields.io/badge/Sunway%20%26%20Lancaster-Dual%20Degree-blueviolet?style=flat-square)](https://sunwayuniversity.edu.my)
[![Academic Standing](https://img.shields.io/badge/CGPA-3.64%20%2F%204.00-emerald?style=flat-square)](#education)
[![Dean's List](https://img.shields.io/badge/Honors-4x%20Dean's%20List-gold?style=flat-square)](#education)

A high-performance personal engineering portfolio built with semantic **HTML5**, modern **Frosted Glassmorphism CSS**, and responsive **vanilla JavaScript**. Engineered to provide technical recruiters and engineering hiring managers with an immediate, verified overview of my systems implementations, academic distinction, and technical competencies.

🌐 **Live Website**: [ignrean.github.io](https://ignrean.github.io)  
📄 **Direct Resume**: [Download Official Resume (PDF)](Rehaan_Mohammed_SWE_Resume.pdf)

---

## 🚀 Key Architectural Features

- **Frosted Glassmorphism Design System**: Custom CSS token engine featuring multi-layer backdrop blurs (`blur(16px)`), ambient gradient lighting mesh, hairline borders, and zero-GPU-overhead radial glows.
- **Interactive Mini-Terminal Widget (CLI)**: In-browser playable terminal inspired by PyTodo, supporting real-time commands (`help`, `projects`, `skills`, `education`, `resume`, `whoami`, `contact`, `clear`) and quick-action command chips.
- **Filterable Bento Project Grid**: Categorized project showcase (`All`, `WebAssembly & PWA`, `Systems & Architecture`, `Computer Vision & AI`, `Research`) featuring quantifiable performance metrics, live demo links, and GitHub repositories.
- **Real-Time Spotlight Command Palette (`⌘K` / `Ctrl+K`)**: Modal search index with instant query filtering, keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`), and direct section deep-linking.
- **Interactive Education & Honors Timeline**: Details of the **Sunway University & Lancaster University (UK)** Dual Degree programme, **3.64 / 4.00 CGPA**, and **4-Semester Dean's List** awards.
- **Zero Layout-Thrashing Navigation**: `IntersectionObserver` observing sections for zero-reflow active navbar tracking, scroll reveal transitions, and GPU-friendly reduced-motion fallbacks.
- **Zero-FOUC Theme Management**: Inline blocking head script preventing dark/light mode flashing before initial paint.
- **Resolution-Independent SVGs**: Replaced raster PNGs with clean inline SVGs, cutting asset bloat by over 1.4 MB.

---

## 🛠️ Featured Engineering Projects

| Project | Tech Stack | Key Metrics & Highlights |
| :--- | :--- | :--- |
| [**PyTodo**](https://pytodo.netlify.app) | Python, WebAssembly (Pyodide), xterm.js, SQLite, PWA | **100% Client-Side Wasm**, sub-16ms ANSI stream latency, offline Service Worker SQLite cache. |
| [**Bantuan**](https://github.com/sunwaydcis/final-project-ignRean) | Scala 3.3, ScalaFX 23, Java 21, sbt, ScalaTest | **18 ScalaTest unit specs (100% pass)**, algebraic data types, 0–100 vulnerability scoring engine. |
| [**H.A.N.D.**](https://github.com/ignRean/H.O.M-hand_operated_mouse) | Python, OpenCV, MediaPipe, DirectShow API | **30+ FPS real-time tracking** of 21 3D landmarks, **-65% jitter reduction** via adaptive EMA filter ($\alpha=0.35$). |
| **Self-Hosted Systems** | Java 21, JVM G1GC Tuning, Tailscale WireGuard | **-45% G1GC pause time spikes**, encrypted WireGuard mesh for 15+ concurrent users, 99.5%+ uptime. |
| **RDBMS Optimization** | PostgreSQL, SQL, Execution Plans, IEEE Format | IEEE research analyzing B-Tree vs. Hash indexing tradeoffs, join algorithms, and execution plan cost modeling. |

---

## 🎓 Education & Academic Distinction

- **Sunway University & Lancaster University (UK)**
  - *Bachelor of Software Engineering (Hons.)* — Dual Degree Programme
  - Expected Graduation: **August 2027** &bull; **CGPA: 3.64 / 4.00**
  - **Dean's List Award (4 Semesters)**:
    - Semester 1 (Sep 2024): 3.75 GPA &bull; Programming Principles (A+), Computer Org (A+)
    - Semester 3 (Apr 2025): 3.81 GPA &bull; Web Fundamentals (A+), Databases (A)
    - Semester 5 (Feb 2026): 3.75 GPA &bull; Software Engineering (A+), Critical Thinking (A+)
    - Semester 6 (Apr 2026): High Honors Continuation

---

## 📜 Professional Certifications

- **Huawei ICT Academy**: HCIA-AI V4.0 Certification (Credential ID: `ICT20260925012831`, Issued Sept 2026)
- **AWS Student Builder Group**: Agentic AI: Ground Zero to Kiro (AWS) Event Series Certificate (Issued June 2026)
- **Sunway University**: Future-Enabled Talent Bootcamp: Campus to Career (Issued June 2026)

---

## ⚡ Quick Start / Local Development

No heavy node package dependencies required. Runs on any standard HTTP static file server:

```bash
# Clone the repository
git clone https://github.com/ignRean/Portfolio-website.git
cd Portfolio-website

# Serve locally using Python
python -m http.server 8080

# Or serve using Node npx
npx serve .
```

Open [http://localhost:8080](http://localhost:8080) in your web browser.

---

## 📬 Contact & Recruiter Inquiries

- **Email**: [rehaanmohiuddinmohammed@gmail.com](mailto:rehaanmohiuddinmohammed@gmail.com)
- **Phone / WhatsApp**: +60 17-707 0448 (Selangor, Malaysia)
- **LinkedIn**: [linkedin.com/in/mohd-rehaan-a8b16533a](https://www.linkedin.com/in/mohd-rehaan-a8b16533a/)
- **GitHub**: [github.com/ignRean](https://github.com/ignRean)
