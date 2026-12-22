// ============================================================
// resumeData.js
// MODEL LAYER — Contains *all* structured data for the resume.
// This file has ZERO UI logic. It only exports clean JSON-like
// objects and arrays for the View to consume.
// ============================================================


// ------------------------------------------------------------
// CONTACT — Basic top-of-page personal info
// ------------------------------------------------------------
export const CONTACT = {
  name: "Jaime Perez",
  location: "El Paso, Texas 79915",
  phone: "(915) 888-7009",
  email: "Jaime123perez43@gmail.com",
  portfolio: "https://jaimeyperez.com/",
  portfolioLabel: "jaimeyperez.com",
  citizenship: "US Citizen",
};

export const SUMMARY =
  "Forward deployed engineer and software developer who takes AI systems from first customer call to production. Leads business development and forward-deployed engineering at a YC-backed AI platform for games, and builds AI agents, RAG tools, and full-stack applications. Brings two years of delivering hospital RTLS and infant protection systems across the U.S. and LATAM, with hands-on networking, server, and database skills. Bilingual in English and Spanish.";


// ------------------------------------------------------------
// EXPERIENCE — Work history shown in the interactive carousel
// Each object = one job entry
// ------------------------------------------------------------
export const EXPERIENCE = [
  {
    id: "white-sands-interactive",
    title: "Head of Business Development & Forward Deployed Engineer",
    company: "White Sands Interactive (YC-backed)",
    dates: "Dec. 2026 - Present",
    badges: [
      " Technical Sales",
      " AI Agents & NPCs",
      " SDKs & Integrations",
      " LLM Orchestration",
      " Game Studios",
    ],
    bullets: [
      "Business Development & Forward-Deployed Engineering: Own sales and forward-deployed engineering at an early-stage, YC-backed, Austin-based platform that gives game NPCs and AI players perception, memory, and action, taking each studio from its first conversation to an AI player running live in its game.",
      "Technical Sales & Discovery: Lead engineer-led sales calls, live demos, and technical discovery with indie through AAA studios, scoping integrations, matching plans to each game's needs, and moving deals to close by proving value in the room.",
      "On-the-Spot Engineering: Build proofs of concept during customer sessions, wiring a studio's existing character classes into the White Sands SDKs (Node, Python, C#, C++) so in-game methods become the legal moves an AI player can take each turn.",
      "Platform & Integration Engineering: Implement and debug integrations on the platform's WebSocket/MCP turn protocol (sessions, turn grants, retries, and reconnects), and help studios connect their own API keys or self-hosted OpenAI- and Anthropic-compatible model servers with fallback across 11 model vendors.",
      "Customer Feedback Loop: Turn field findings into SDK fixes, documentation, and reference integrations, and shape product direction with the founders for character memory, the control dashboard, and multi-model routing.",
    ],
    // Shorter bullets for the PDF (falls back to bullets when absent)
    pdfBullets: [
      "Own sales and forward-deployed engineering at a YC-backed platform that gives game NPCs and AI players perception, memory, and action, taking studios from first call to an AI player live in their game.",
      "Lead engineer-led sales calls, demos, and technical discovery with indie through AAA studios, building proofs of concept on the spot with the White Sands SDKs (Node, Python, C#, C++).",
      "Debug integrations on the WebSocket/MCP turn protocol, connect studio-hosted OpenAI- and Anthropic-compatible models, and turn field findings into SDK fixes, docs, and product direction.",
    ],
  },
  {
    id: "forward-deployment-engineer",
    title: "Forward Deployed Engineer (FDE)",
    company: "Confidential Employer",
    dates: "Nov. 2026 - Present",
    badges: [
      " Software Engineering",
      " Systems Architecture",
      " Client Deployments",
      " APIs & Integrations",
      " Automation",
    ],
    bullets: [
      "End-to-End Engineering Ownership: Drive complex, client-facing technical deployments spanning solution architecture, custom software development, systems integration, and production readiness.",
      "Software Engineering & Automation: Architect and develop scalable applications, APIs, automation frameworks, and custom integrations to solve complex operational challenges.",
      "Forward-Deployed Problem Solving: Operate at the intersection of software engineering, systems architecture, and field execution, transforming ambiguous business requirements into production-grade technical solutions.",
      "Mission-Critical Systems Delivery: Engineer reliable, high-performance solutions across distributed environments, addressing infrastructure complexity, system interoperability, and production optimization.",
    ],
    pdfBullets: [
      "Drive client-facing technical deployments end to end, from solution architecture and custom software through systems integration and production readiness.",
      "Build applications, APIs, automation, and integrations that turn ambiguous business requirements into reliable production systems across distributed environments.",
    ],
  },

  {
    id: "securitas",
    title: "Solutions Engineer / Technical Project Manager / Software Developer",
    company: "Securitas Healthcare",
    dates: "Oct. 2024 - Oct. 2026",

    // Badges displayed visually on each experience card
    badges: [
      " RF/RTLS",
      " Networking",
      " Hospitals",
      " Project Management",
      " Software Development",
      " AI & Automation",
      " LATAM"
    ],

    // Bullet points displayed in the experience detail view
    bullets: [
      "Lead end-to-end architecture and delivery for hospital-wide RTLS, Hugs & Kisses infant protection, and environmental monitoring systems, translating clinical workflows into Cisco wireless, RF, server, database, and high-availability designs.",
      "Serve as the primary technical partner to hospital IT, clinical leaders, executives, and sales teams from discovery and solution demonstrations through implementation, validation, go-live, and post-deployment troubleshooting.",
      "Own LATAM solution delivery as the sole bilingual English/Spanish solutions engineer, leading implementations across Puerto Rico, Costa Rica, and Mexico while adapting training and technical plans to regional teams and clinical environments.",
      "Direct multi-site project execution across budgets, vendors, resource plans, milestones, risks, and escalations, coordinating engineering, product, sales, clinical, and customer teams around deployment readiness.",
      "Diagnose complex production issues across wireless networks, Windows and Linux servers, SQL Server, Tomcat, ActiveMQ, authentication, certificates, and HA infrastructure; convert field evidence into repeatable diagnostic and remediation playbooks.",
      "Build privacy-conscious engineering tools - including HAR/PCAP diagnostics, guarded configuration agents, architecture generators, and citation-grounded knowledge assistants - to standardize planning, troubleshooting, configuration, and knowledge transfer."
    ],

    // Condensed, past-tense bullets for the PDF
    pdfBullets: [
      "Led end-to-end architecture and delivery for hospital RTLS, Hugs & Kisses infant protection, and environmental monitoring systems, translating clinical workflows into Cisco wireless, RF, server, database, and HA designs.",
      "Served as primary technical partner to hospital IT, clinical leaders, executives, and sales from discovery through go-live, and owned LATAM delivery as the sole bilingual solutions engineer (Puerto Rico, Costa Rica, Mexico).",
      "Directed multi-site execution across budgets, vendors, milestones, and escalations; diagnosed production issues across wireless, Windows/Linux servers, SQL Server, Tomcat, ActiveMQ, certificates, and HA infrastructure.",
      "Built privacy-conscious engineering tools (HAR/PCAP diagnostics, guarded configuration agents, architecture generators, citation-grounded knowledge assistants) to standardize troubleshooting and knowledge transfer.",
    ],

  },

  {
    id: "entheospace",
    title: "Software Engineer",
    company: "Entheospace",
    dates: "Feb. 2024 - May 2025",

    badges: [" JS/PHP/SQL", " Full-stack", " Automation"],

    bullets: [
      "Developed and maintained web-based software using JavaScript, PHP, SQL, HTML, and CSS.",
      "Collaborated with cross-functional teams to integrate systems seamlessly.",
      "Improved software reliability by ~20% via testing and debugging.",
      "Integrated cloud solutions and automation to streamline inventory and logistics.",
    ],
  },

  {
    id: "vclean",
    title: "Account Manager",
    pdfHide: true, // website only
    company: "V-Clean",
    dates: "2022 - 2023",

    badges: [" Client Success", " Sales Ops", " Quoting App"],

    bullets: [
      "Managed client relationships; contributed to ~15% YoY revenue growth.",
      "Built a centralized project-phase database to boost efficiency.",
      "Developed a quoting website; reduced the sales cycle by ~30%.",
    ],
  },

  {
    id: "boots",
    title: "Procurement Manager",
    pdfHide: true, // website only
    company: "Jocelynne's Boots (Remote)",
    dates: "2019 - 2022",

    badges: [" Sourcing", " Vendors", " Laser-Etch"],

    bullets: [
      "Sourced and managed procurement for a leather-goods network.",
      "Implemented laser-etched leather products, driving ~10% revenue lift.",
      "Maintained vendor relationships; reduced lead times and expedited delivery.",
    ],
  },

  {
    id: "pharmtech",
    title: "Pharmacy Technician",
    pdfHide: true, // website only
    company: "UMC Lubbock, Las Palmas Medical Center",
    dates: "2019 - Present",

    badges: [" Compounding", " Nursing Communication", " Patient Care"],

    bullets: [
      "Enhanced digital pharmacy operations by resolving technical issues.",
      "Compounded and modified prescriptions with ~99% accuracy.",
      "First pharmacy technician recognized annually by nurses for excellence.",
      "Built foundational knowledge of medical devices (e.g., pacemakers).",
    ],
  },
];


// ------------------------------------------------------------
// PROJECTS — Portfolio projects grid
// Each object = one project card
// ------------------------------------------------------------
export const PROJECTS = [
  {
    name: "Knellward, a Boss Fight Played by WSI-1",
    portfolioRank: 0,
    featured: true,
    desc:
      "Browser boss-fight showcase for WSI-1, White Sands Interactive's proprietary AI decision model. WSI-1 doesn't write text: it reads the state of a game and chooses among the actions the game allows. Here it can play the boss, the hero, or both sides, and a live decision graph shows what it saw and what it chose. The game talks to the model through the White Sands Node SDK: it sends a short view of the fight, asks its questions as one tool call, and gets back an opening attack, its timing, and what should follow. WSI-1 chooses the tactics; the game's own code times and carries out every blow. A deterministic TypeScript engine runs three bosses at 120 steps a second, so recorded fights replay exactly. Without a key, the page plays recorded WSI-1 choices and says so.",
    tags: ["TypeScript", "Next.js", "React", "Three.js", "WSI-1", "White Sands SDK", "Function Calling", "Web Audio"],
    pdfTags: ["TypeScript", "Next.js", "Three.js", "Function Calling"],
    link: "https://www.whitesandsint.com/",
    linkLabel: "Visit White Sands ↗",
    bullets: [
      "Built a Next.js and Three.js boss fight in which WSI-1 plays the boss, the hero, or both through the White Sands Node SDK, with a live graph of each decision.",
      "Designed one tool call that returns a whole attack string per reply, so combos run at frame speed between model answers, on a deterministic 120-step engine that replays recorded fights exactly.",
    ],
    // Shorter bullets so the PDF stays at two pages
    pdfBullets: [
      "Built a Next.js and Three.js boss fight for WSI-1, White Sands' proprietary AI decision model, which reads the state of a game and chooses among the actions the game allows instead of writing text.",
      "Connected WSI-1 through the White Sands Node SDK to play the boss, the hero, or both, with one tool call returning a whole attack string and a live graph of each decision.",
    ],
  },
  {
    name: "JARVIS Personal AI Command Center",
    portfolioRank: 1,
    featured: true,
    desc:
      "Personal AI command center live at jarvisjp.dev, running as seven containers on AWS EC2 with a separate sandbox worker. After Google sign-in, a phone-first React app brings Gmail from several Google accounts, Google Calendar, read-only Outlook, Slack, Linear and Plaid into one Home with tasks, an approvals inbox, travel, people and memory. Chat tries the owner's Claude Code plan before capped Anthropic and OpenAI keys, and nothing sends, archives or trashes mail or writes to Calendar until the owner confirms a sealed, single-use approval. An isolated container trades an Alpaca paper account (no real money), dev terminals and Claude Code run in sandboxed containers on the worker, and a public guest demo replays recorded answers with no AI calls.",
    tags: ["React", "TypeScript", "Fastify", "PostgreSQL", "Anthropic API", "OpenAI API", "Google APIs", "Microsoft Graph", "Plaid", "Docker", "AWS"],
    pdfTags: ["TypeScript", "React", "Fastify", "PostgreSQL", "AWS"],
    link: "https://jarvisjp.dev",
    linkLabel: "Open JARVIS ↗",
    bullets: [
      "Built a Google-authenticated React and Fastify command center at jarvisjp.dev that unifies Gmail across several accounts, Google Calendar, read-only Outlook, Slack, Linear and production Plaid, and routes chat through an optional TypeSafe classifier to an approval-gated Gmail/Calendar tool agent or an orchestrator that tries the Claude Code plan before metered, capped API keys.",
      "Gated mail sends, archives, trash and Calendar writes behind sealed, expiring single-use approvals; isolated equities-only Alpaca paper trading in its own locked-down container with a kill switch engaged at startup; and built a queued coding pipeline that runs in sandboxed worker containers and pushes only agent branches.",
      "Shipped 65+ production releases as hardened Docker Compose on AWS EC2 with tmpfs secrets and flags pinned per release, each gated by independent review, a local check of about 4,900 tests, a restore-proven backup and a cutover that rolls back on a failed start.",
    ],
    // Shorter bullets so the PDF stays at two pages
    pdfBullets: [
      "Built and run a personal AI command center, live at jarvisjp.dev, that unifies Gmail, Google Calendar, read-only Outlook, Slack, Linear, and Plaid, and routes chat between a tool agent and a multi-provider orchestrator.",
      "Gated every mail send and Calendar write behind sealed, single-use approvals, and isolated paper trading and AI coding jobs in locked-down containers.",
      "Shipped 65+ production releases on AWS EC2, each gated by about 4,900 tests, a restore-proven backup, and automatic rollback on a failed start.",
    ],
  },
  {
    name: "Aside macOS AI Assistant",
    portfolioRank: 2,
    featured: true,
    desc:
      "macOS desktop assistant that answers from a screenshot, live call audio, the selected project folder, and attached documentation pages. The panel floats click-through over other apps until a shortcut makes it interactive, and each question routes to the Anthropic or OpenAI streaming APIs or to a signed-in Codex or Claude Code CLI. Project access stays read-only, and answers cite the files and lines they drew from.",
    tags: ["Electron", "Node.js", "Swift", "Core Audio", "Anthropic API", "OpenAI API", "WebSockets", "macOS"],
    pdfTags: ["Electron", "Swift", "Core Audio", "Anthropic API", "OpenAI API"],
    bullets: [
      "Built a macOS Electron assistant whose click-through overlay sits over other apps until a shortcut makes it interactive, routing screenshot, voice, and typed questions to the Anthropic and OpenAI APIs or a signed-in CLI.",
      "Grounded every backend in read-only project context through a watched 1,500-file source index that cuts JS and TS excerpts on syntax boundaries, and streamed call audio from a Swift Core Audio helper into transcription.",
    ],
    // Shorter bullets so the PDF stays at two pages
    pdfBullets: [
      "Built a macOS overlay assistant that answers from screenshots, live call audio, and read-only project source, routing each question to the Anthropic or OpenAI APIs or a signed-in Codex or Claude Code CLI.",
      "Streamed call audio from a Swift Core Audio helper into transcription, and grounded answers in a watched 1,500-file source index.",
    ],
  },
  {
    name: "InterviewOS Integration Training Hub",
    portfolioRank: 3,
    desc:
      "A tabbed interview-practice workspace that connects three focused labs: Flightlab for drone integrations and C2, RESTcraft for HTTP/API fluency, and SystemForge for system-design interviews. Includes guided missions, simulated failures, browser-saved progress, and a local launcher for running the full practice environment together.",
    tags: ["Next.js", "JavaScript", "REST APIs", "WebSockets", "C2", "System Design", "Vercel"],
    pdfTags: ["JavaScript", "REST APIs", "WebSockets", "System Design"],
    link: "https://interviewos-hub.vercel.app",
    linkLabel: "Open training hub ↗",
    bullets: [
      "Built a single tabbed workspace that embeds three interactive training applications while preserving each lab's local browser state and hands-on exercises.",
      "Added beginner-friendly missions covering WebSockets, REST/SOAP decisions, authentication, retries, C2 data flow, capacity estimates, reliability tradeoffs, and interview rehearsal.",
    ],
  },
  {
    name: "Gateway Architectural Designer",
    portfolioRank: 10,
    desc:
      "Local-first engineering application for planning Securitas Healthcare gateway placement across multi-floor hospitals. Imports PDF and image floor plans, aligns and calibrates them to real-world scale, projects gateway stacks between floors, simulates estimated coverage, supports interactive 2D and 3D review, and exports portable project files and multi-page engineering PDFs. Packaged as a self-contained Windows application with no cloud dependency.",
    tags: ["React", "TypeScript", "Three.js", "Konva", "PDF.js", "IndexedDB", "Vitest"],
    pdfTags: ["React", "TypeScript", "Three.js", "Konva", "PDF.js"],
    bullets: [
      "Built a local-first React/TypeScript tool for importing, aligning, and calibrating multi-floor hospital plans, then placing vertically projected gateway stacks with per-floor adjustments and estimated coverage overlays.",
      "Added interactive 2D/3D review, IndexedDB autosave, portable project archives, high-resolution engineering PDF export, automated tests, and self-contained Windows distribution.",
    ],
  },
  {
    name: "MobileView HAR & Network Analyzer",
    portfolioRank: 4,
    featured: true,
    desc:
      "Local diagnostic and RAG platform that correlates HAR traffic, MobileView logs and configuration evidence, PCAP/PCAPNG captures, and retrieved product knowledge to explain performance and network failures. Combines a deterministic rule engine with citation-grounded AI analysis, privacy screening, interactive network maps, multi-format reporting, and Docker or standalone Windows distribution.",
    tags: ["TypeScript", "RAG", "React", "Express", "PCAP/PCAPNG", "Rule Engine", "Anthropic API", "Docker"],
    pdfTags: ["TypeScript", "RAG", "Express", "PCAP", "Docker"],
    bullets: [
      "Built a local React/TypeScript and Express platform that correlates HAR traffic, MobileView logs, configuration evidence, PCAP/PCAPNG captures, and RAG-retrieved product knowledge to isolate application and network delays.",
      "Combined deterministic diagnostics with citation-grounded AI narratives, sensitivity screening, interactive network maps, multi-format reports, and Docker or standalone Windows distribution.",
    ],
    // Shorter bullets so the PDF stays at two pages
    pdfBullets: [
      "Built a local platform that correlates HAR traffic, MobileView logs, configuration evidence, packet captures, and RAG-retrieved product knowledge to isolate application and network delays.",
      "Combined deterministic diagnostics with citation-grounded AI narratives, sensitivity screening, interactive network maps, multi-format reports, and Docker or standalone Windows distribution.",
    ],
  },
  {
    name: "HUGS Configuration AI Agent",
    portfolioRank: 5,
    featured: true,
    desc:
      "Safety-gated LangGraph system for configuring MobileView HUGS infant-protection environments. Converts site configuration sheets into validated intent, detects live drift, proposes a plan, requires human approval and administrator authorization before SOAP/SQL writes, then independently re-reads the system and produces an audit bundle.",
    tags: ["Python", "LangGraph", "FastAPI", "SOAP", "SQL Server", "Docker", "Human-in-the-Loop"],
    pdfTags: ["Python", "LangGraph", "SOAP", "SQL Server", "Docker"],
    bullets: [
      "Designed a two-agent LangGraph workflow that converts site configuration sheets into validated intent, detects live HUGS configuration drift, and produces an approval-ready change plan.",
      "Enforced dry-run defaults, human approval, administrator authorization, deterministic SOAP/SQL adapters, independent read-back verification, and auditable results for safety-critical changes.",
    ],
  },
  {
    name: "Solar System Operations Hub",
    portfolioRank: 11,
    desc:
      "Secure local operations portal that presents approved healthcare engineering applications as an interactive 3D constellation. Includes schema-validated hot-reload registration, live health polling, signed sessions, role-based access, one-time confirmations for service-impacting actions, loopback-only reverse proxying, and managed process controls.",
    tags: ["React", "TypeScript", "Three.js", "Express", "SQLite", "RBAC", "Vitest"],
    pdfTags: ["React", "TypeScript", "Three.js", "Express", "Security"],
    bullets: [
      "Built a React/Three.js operations portal with deterministic 3D visualization, schema-validated app registration, live health polling, an accessible dashboard, and managed application processes.",
      "Implemented signed sessions, role-based access, single-use confirmations for service-impacting actions, fail-closed exclusions, and loopback-only reverse proxy controls.",
    ],
  },
  {
    name: "MV J-Sage Knowledge Assistant",
    portfolioRank: 6,
    featured: true,
    desc:
      "Local citation-grounded assistant for a 959-document MobileView and AeroScout knowledge corpus. Uses BM25 retrieval, symptom-vocabulary query expansion, tool-assisted re-query, source citations, Mermaid diagrams, and DOCX/PDF export while keeping raw customer references out of shipped artifacts.",
    tags: ["TypeScript", "RAG", "React", "Express", "Anthropic API", "SQLite", "Docker"],
    pdfTags: ["TypeScript", "RAG", "React", "SQLite", "Docker"],
    bullets: [
      "Created a citation-grounded RAG assistant for a 959-document MobileView/AeroScout corpus with BM25 retrieval, symptom-aware query expansion, tool-assisted re-query, and inline Mermaid diagrams.",
      "Added DOCX/PDF export, local SQLite persistence, Docker packaging, and a sanitized-reference pipeline that prevents raw customer identifiers from entering shipped artifacts.",
    ],
  },
  {
    name: "Dynamic System Architecture Builder",
    portfolioRank: 12,
    desc:
      "Desktop and online architecture-design platform for RTLS/HUGS environments. Expanded the original Tkinter + Graphviz builder with ELK auto-layout, a Next.js web implementation, shared configuration mapping, layout and PDF export APIs, URL-driven config loading, and professional SVG/PNG/PDF output generation for Cisco and Non-Cisco HA or singular deployments.",
    tags: ["Python", "Tkinter", "Next.js", "TypeScript", "ELK.js", "Graphviz", "ReportLab", "PyInstaller"],
    bullets: [
      "Desktop and web platform for designing Cisco and Non-Cisco RTLS/HUGS network architectures; desktop version packaged as a standalone Windows EXE via PyInstaller with Graphviz rendering.",
      "Next.js web implementation with ELK.js auto-layout; exports professional SVG, PNG, and PDF diagrams via URL-driven configuration and a ReportLab pipeline.",
    ],
  },
  {
    name: "Environmental Monitoring Analysis Tool",
    portfolioRank: 13,
    desc:
      "Local Python web application for analyzing Securitas MobileView environmental monitoring exports. Built a configurable rule engine to cross-reference asset and tag inventories, flag compliance and naming anomalies, drive interactive filtering dashboards, and export client-ready Excel reports for investigation and remediation planning.",
    tags: ["Python", "Flask", "openpyxl", "xlrd", "Rule Engine", "Excel Automation"],
    bullets: [
      "Python/Flask web app that parses Securitas MobileView exports and applies a configurable rule engine to cross-reference asset inventories and flag compliance and naming anomalies.",
      "Drives interactive filtering dashboards and generates client-ready Excel reports for investigation and remediation planning.",
    ],
  },
  {
    name: "Project Management System",
    portfolioRank: 8,
    desc:
      "Full-stack Next.js platform for managing multi-stage hospital implementation projects. Features sequential workflow stages, AI-powered email generation, client info management, Supabase integration, Prisma ORM, and a real-time dashboard with dark/light theme toggle. Designed for field engineers coordinating deployments across multiple hospital sites.",
    tags: ["Next.js", "React", "Supabase", "Prisma ORM", "AI (OpenAI)", "TypeScript", "SQL"],
    bullets: [
      "Full-stack Next.js platform for coordinating multi-stage hospital RTLS deployments with sequential workflow stages, AI-powered email drafting (OpenAI), and a real-time project dashboard.",
      "Supabase and Prisma ORM backend with TypeScript throughout; supports multi-site field engineer coordination with client info management and dark/light theme.",
    ],
  },
  {
    name: "Machine Learning Tumor Classification",
    portfolioRank: 7,
    desc:
      "CNN model classifying brain tumor tissues from MRI scans. Achieved ~93% test accuracy across 7,000+ images spanning four tumor classes.",
    tags: ["Python", "Keras", "CNN", "Medical Imaging"],
    bullets: [
      "Built a CNN with Keras to classify brain tumor tissues from MRI scans; achieved ~93% test accuracy across 7,000+ RGB images in four tumor classes.",
      "Trained a from-scratch two-block Conv2D network over 20 epochs, evaluating on a 656-image held-out test set with a confusion matrix and per-class report.",
    ],
  },
  {
    name: "AI Face Detection",
    portfolioRank: 9,
    desc:
      "dlib + OpenCV face detection with ~96% accuracy; bounding-box overlays with robust performance.",
    tags: ["Python", "OpenCV", "dlib", "Computer Vision"],
  },
  {
    name: "LPMC Scheduler",
    portfolioRank: 14,
    desc:
      "Responsive scheduling portal for Las Palmas Medical Center supporting public pharmacist and tech schedule viewing, admin Excel uploads, PTO request submission and approval workflows, downloadable schedule files, and durable cloud-backed storage. Built with a Vite frontend and Node/Vercel deployment flow using Blob storage and Postgres, with local JSON/file fallbacks for offline development.",
    tags: ["Vite", "JavaScript", "Node.js", "Postgres", "Vercel Blob", "Excel Processing"],
    bullets: [
      "Responsive scheduling portal for Las Palmas Medical Center with public schedule viewing, admin Excel uploads, and PTO request and approval workflows.",
      "Vite frontend with a Node/Vercel backend using Vercel Blob and Postgres for cloud-backed storage; includes local JSON fallbacks for offline development.",
    ],
  },
  {
    name: "Jocelynne's Boots Invoice System",
    portfolioRank: 17,
    desc:
      "Next.js invoicing and operations dashboard for a custom boot business with login flow, client and product management, invoice creation, printable invoice detail pages, status updates, notifications, and Supabase-backed persistence. Structured as a modern admin workspace with reusable UI components and dashboard views for clients, products, invoices, and settings.",
    tags: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Invoice Workflow"],
  },
  {
    name: "Project Milestone Tracker",
    portfolioRank: 16,
    desc:
      "Mobile-first project tracking web app built with Vite and Supabase. Features role-based access (admin/user), real-time workflow step tracking across 5 milestone phases, progress circle visualization, admin user creation portal, project archiving, and full Supabase-backed persistence. Deployed to Vercel.",
    tags: ["Vite", "Supabase", "JavaScript", "Role-Based Auth", "Vercel"],
  },
  {
    name: "Inventory Management System",
    portfolioRank: 19,
    desc:
      "Full-stack inventory app automating stock tracking and updates to optimize operations for various company use.",
    tags: ["JavaScript", "PHP", "SQL", "jQuery", "Full-stack"],
  },
  {
    name: "Engine Map Filter Application",
    portfolioRank: 15,
    desc:
      "Windows desktop app for filtering and optimizing AeroScout Engine Map ZIP archives before Fieldwire uploads. Features drag-and-drop batch processing, auto map-ID scanning, checkboxes for ID selection, configurable output folder, automatic archive splitting for Fieldwire's 200 MB limit, partition recombination, and a map image collage viewer. Packaged as a standalone EXE for hospital server deployment.",
    tags: ["Python", "Tkinter", "PyInstaller", "Fieldwire", "Windows"],
    bullets: [
      "Windows desktop app that filters and optimizes AeroScout Engine Map ZIP archives before Fieldwire uploads; auto-splits archives at the 200 MB limit and recombines partitions on demand.",
      "Drag-and-drop batch processing with auto map-ID scanning and a map image collage viewer; packaged as a standalone EXE for hospital server deployment.",
    ],
  },
  {
    name: "Aeroscout Log Filtering App",
    portfolioRank: 18,
    desc:
      "Desktop application for parsing and analyzing Aeroscout MobileView logs with time-window grouping. Features drag-and-drop processing and automated Excel reporting to accelerate system troubleshooting and diagnostics.",
    tags: ["Python", "Tkinter", "openpyxl", "PyInstaller"],
  },
  {
    name: "Particle Simulator",
    portfolioRank: 20,
    desc:
      "Python/Django + SQLite simulator; scraped periodic-table data and modeled particle interactions (mass/charge).",
    tags: ["Python", "Django", "SQLite", "Web Scraping"],
  },
  {
    name: "Sias' Salt E-Commerce",
    portfolioRank: 21,
    desc:
      "Premium product landing page for an artisan salt brand featuring custom visual design, responsive navigation, polished motion, immersive hero treatment, Supabase integration, and Three.js-driven presentation touches to create a more elevated online shopping experience.",
    tags: ["HTML", "CSS", "JavaScript", "Supabase", "Three.js", "Responsive Design"],
  },
].sort((a, b) => a.portfolioRank - b.portfolioRank);


// ------------------------------------------------------------
// EDUCATION — Academic history
// ------------------------------------------------------------
export const EDUCATION = [
  {
    school: "University of Texas at El Paso",
    degree: "Bachelor of Science in Biochemistry and Computer Science",
    dates: "2019 - 2024",

    // Achievements/honors under the degree
    bullets: [
      "Dean's List",
      "Best Medical Science Student",
      "Best Mathematical Student",
    ],
  },
];

// ------------------------------------------------------------
// LANGUAGES — Spoken languages
// ------------------------------------------------------------
export const LANGUAGES = [
  "English - Native",
  "Spanish - Fluent",
];



// ------------------------------------------------------------
// SKILLS — Structured skill categories
// Shown as badge rows in the Skills section
// ------------------------------------------------------------
export const SKILLS = {
  programming: [
    "Python",
    "TypeScript",
    "JavaScript",
    "SQL",
    "Next.js",
    "React",
    "Node.js",
    "Express",
    "Flask",
    "PHP",
    "HTML/CSS",
    "API Integration",
  ],

  infrastructure: [
    "Networking & IP configuration",
    "RF/RTLS systems",
    "Server deployment",
    "Cloud architecture",
    "Vercel deployment",
    "Postgres / Supabase",
    "Blob storage",
    "System commissioning",
    "Hardware/software troubleshooting",
  ],

  software: [
    "Full-stack web development",
    "Automation scripting",
    "Database design",
    "System integration",
    "RAG & AI agent orchestration",
    "Network traffic analysis",
    "Privacy-aware local AI systems",
    "Excel data processing",
    "Rule-engine design",
    "Diagram generation & export pipelines",
  ],

  medical: [
    "Healthcare technology systems",
    "Medical device knowledge",
    "Clinical workflow understanding",
    "Medical terminology",
  ],

  soft: [
    "Client management",
    "Problem solving",
    "Communication",
    "Cross-functional collaboration",
    "Simplifying complex systems",
  ],

  sales: [
    "Technical sales",
    "Solution selling",
    "Stakeholder coordination",
    "Bilingual client relationship building",
    "Objection handling",
  ],
};



// ------------------------------------------------------------
// LEADERSHIP — Involvement, leadership roles, organizations
// Rendered as bullet list in Leadership section
// ------------------------------------------------------------
export const LEADERSHIP = [
  "Assistant Project Manager - Securitas Healthcare Latin-American HUGS Projects",
  "Volunteer/Member - American Heart Association, University Medical Center, Local Churches",
  "Treasurer - Health Occupations Students of America (HOSA)",
  "Member - Dr. Bernard Harris Pre-Medical Society (TTU), Coding Interview Club",
  "Research Assistant - Texas Tech University, University of Texas at El Paso",
  "Programming Assistant - Back-end development for small businesses & university projects",
  "AI Club - Securitas Healthcare AI development playground developer and tester"
];

// ------------------------------------------------------------
// TOOLS — Platforms, software, and infrastructure tools
// ------------------------------------------------------------
export const TOOLS = [
  "Claude",
  "Anthropic API",
  "LangGraph",
  "ChatGPT",
  "Gemini",
  "Ollama",
  "Docker",
  "Git",
  "Salesforce",
  "Fieldwire",
  "Microsoft SQL Server",
  "Supabase",
  "Vercel",
  "Linux",
  "Windows Server",
  "VMware / Hyper-V",
  "Cisco Wireless LAN Controller (WLC)",
  "Apache Tomcat",
  "OpenSSL",
  "ReportLab",
  "openpyxl",
  "Notion",
  "Obsidian",
  "Confluence",
  "Jira",
];

