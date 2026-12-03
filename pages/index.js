"use client";

import { useEffect, useState, useRef } from "react";

// Controllers
import { useRevealOnScroll } from "../controller/useRevealOnScroll";
import { useDotNavTracking, useFloatingNavVisibility } from "../controller/useParallaxScroll";

// Data
import {
  CONTACT,
  EXPERIENCE as ExperienceData,
  PROJECTS as ProjectData,
  EDUCATION as EducationData,
  SKILLS as SkillsData,
  LEADERSHIP as Leadership,
  LANGUAGES as LanguagesData,
  TOOLS as ToolsData,
} from "../models/resumeData";
import { ARCHITECTURE } from "../models/architectureData";

// Views
import { SectionTitle } from "../views/SectionTitle";
import { BadgeRow } from "../views/BadgeRow";
import { ExperienceSlots } from "../views/ExperienceSlots";
import { ProjectCard } from "../views/ProjectCard";
import { WelcomeOverlay } from "../views/WelcomeOverlay";
import { BB8Toggle } from "../views/BB8Toggle";
import { ArchitectureModal } from "../views/ArchitectureModal";

// Section IDs used by dot nav and scroll tracking
const SECTION_IDS = ["hero", "experience", "projects", "education", "skills", "tools", "leadership"];

// Projects arrive a batch at a time rather than all at once.
const PROJECT_PAGE_SIZE = 5;

// Website-only experience: keep models/resumeData.js and public/Resume.pdf unchanged.
const ONLINE_EXPERIENCE = [
  {
    id: "white-sands-interactive",
    title: "Head of Business Development & Forward Deployed Engineer",
    company: "White Sands Interactive (YC-backed)",
    dates: "12/26 – Current",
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
  },
  {
    id: "forward-deployment-engineer",
    title: "Forward Deployed Engineer (FDE)",
    company: "Confidential Employer",
    dates: "11/26 – Current",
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
  },
  ...ExperienceData.map((role) =>
    role.id === "securitas"
      ? { ...role, dates: "Oct. 2024 - Oct. 2026" }
      : role
  ),
];

// Projects joined with their architecture diagrams (kept in a separate model so
// resume/PDF generation stays driven purely by resumeData).
const PROJECTS_WITH_ARCHITECTURE = ProjectData.map((project) => {
  const arch = ARCHITECTURE[project.name];
  return arch
    ? { ...project, architecture: arch.diagram, architectureSummary: arch.summary }
    : project;
});

export default function Page() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PROJECT_PAGE_SIZE);
  const [isMobileProjects, setIsMobileProjects] = useState(false);
  const [archProject, setArchProject] = useState(null);
  const pagerRef = useRef(null);
  // Count before the last batch landed, so only the new cards animate in.
  const lastCountRef = useRef(PROJECT_PAGE_SIZE);
  // true = DARK (checked), false = LIGHT (unchecked)
  const [isDark, setIsDark] = useState(true);

  // Activate scroll animations
  useRevealOnScroll();

  // Track active section for dot nav + floating nav
  useDotNavTracking(SECTION_IDS);

  // Show floating nav after welcome overlay clears
  useFloatingNavVisibility(!showWelcome);

  // Mobile breakpoint detection
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = (e) => setIsMobileProjects(e.matches);
    sync(mq);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Theme persistence + apply data-theme attribute
  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("theme");
    if (saved === "light") setIsDark(false);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const theme = isDark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [isDark]);

  const handleThemeToggle = () => setIsDark((v) => !v);

  // Smooth scroll to section
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Copy email
  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT.email).catch(() => {
      alert("Copy not supported — please copy manually.");
    });
  };

  const allProjects = PROJECTS_WITH_ARCHITECTURE;
  const visibleProjects = allProjects.slice(0, visibleCount);
  const remainingProjects = allProjects.length - visibleCount;
  const nextBatchSize = Math.min(PROJECT_PAGE_SIZE, remainingProjects);
  const isShowingExtra = visibleCount > PROJECT_PAGE_SIZE;

  const loadMoreProjects = () => {
    lastCountRef.current = visibleCount;
    setVisibleCount((count) => Math.min(count + PROJECT_PAGE_SIZE, allProjects.length));
  };

  const collapseProjects = () => {
    lastCountRef.current = PROJECT_PAGE_SIZE;
    setVisibleCount(PROJECT_PAGE_SIZE);
    // Scroll back to the control once the grid has shrunk.
    setTimeout(() => {
      pagerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  return (
    <>
      {showWelcome && <WelcomeOverlay onComplete={() => setShowWelcome(false)} />}

      {/* ──────────────── FLOATING TOP NAV ──────────────── */}
      <nav className={`floating-nav nav-hidden`} aria-label="Site navigation">
        <div className="nav-brand-logo-sep">
          <div className="nav-brand-logo" role="img" aria-label="LLC Logo" />
        </div>

        <div className="nav-links">
          {SECTION_IDS.slice(1).map((id) => (
            <button
              key={id}
              type="button"
              data-section={id}
              onClick={() => scrollTo(id)}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </div>

        <div className="nav-theme-wrap">
          <BB8Toggle checked={isDark} onChange={handleThemeToggle} />
        </div>

        <a
          href="/Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-pdf-btn"
        >
          {/* Document icon */}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
          </svg>
          PDF
        </a>
      </nav>

      {/* ──────────────── RIGHT DOT NAV ──────────────── */}
      <nav className="dot-nav" aria-label="Section navigation">
        <button className="dot-nav-item dot-active" data-section="hero" data-label="Top" aria-label="Scroll to top" onClick={() => scrollTo("hero")} />
        <button className="dot-nav-item" data-section="experience" data-label="Experience" aria-label="Scroll to Experience" onClick={() => scrollTo("experience")} />
        <button className="dot-nav-item" data-section="projects" data-label="Projects" aria-label="Scroll to Projects" onClick={() => scrollTo("projects")} />
        <button className="dot-nav-item" data-section="education" data-label="Education" aria-label="Scroll to Education" onClick={() => scrollTo("education")} />
        <button className="dot-nav-item" data-section="skills" data-label="Skills" aria-label="Scroll to Skills" onClick={() => scrollTo("skills")} />
        <button className="dot-nav-item" data-section="tools" data-label="Tools" aria-label="Scroll to Tools" onClick={() => scrollTo("tools")} />
        <button className="dot-nav-item" data-section="leadership" data-label="Leadership" aria-label="Scroll to Leadership" onClick={() => scrollTo("leadership")} />
      </nav>

      <main className={`site ${showWelcome ? "site-blur" : ""}`}>

        {/* ══════════════════════════════════════
            HERO
        ══════════════════════════════════════ */}
        <section id="hero" className="hero-section">

          <div className="hero-eyebrow">Solutions Engineer &amp; Software Developer</div>

          <h1 className="hero-name">
            <span className="gradient-text">{CONTACT.name}</span>
          </h1>

          <p className="hero-subtitle">
            Healthcare Systems · Software &amp; AI · Technical Delivery
          </p>

          <div className="hero-languages">
            {LanguagesData.map((lang) => (
              <span key={lang} className="lang-badge">{lang}</span>
            ))}
            <span className="lang-badge">{CONTACT.citizenship}</span>
            <span className="lang-badge">{CONTACT.location}</span>
            <span className="lang-badge">{CONTACT.phone}</span>
          </div>

          <div className="hero-cta">
            <button type="button" className="btn-primary" onClick={() => scrollTo("experience")}>
              View Experience ↓
            </button>
            <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Download PDF
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="btn-secondary"
            >
              Send Email
            </a>
          </div>

          {/* Stats counters */}
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-num-wrap">
                <span className="stat-num" data-count={ProjectData.length}>0</span>
                <span className="stat-suffix">+</span>
              </div>
              <span className="stat-label">Projects Built</span>
            </div>
            <div className="stat">
              <div className="stat-num-wrap">
                <span className="stat-num" data-count="5">0</span>
                <span className="stat-suffix">+</span>
              </div>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <div className="stat-num-wrap">
                <span className="stat-num" data-count="2">0</span>
              </div>
              <span className="stat-label">Languages</span>
            </div>
            <div className="stat">
              <div className="stat-num-wrap">
                <span className="stat-num" data-count="3">0</span>
              </div>
              <span className="stat-label">Domains</span>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="hero-scroll" aria-hidden="true">
            <div className="hero-scroll-line" />
            <span>Scroll</span>
          </div>
        </section>

        {/* ── Content below hero ── */}
        <div className="content-wrap">

          {/* ══════════════════════════════════════
              EXPERIENCE
          ══════════════════════════════════════ */}
          <section id="experience" className="section" data-reveal>
            <SectionTitle num={1} pill="← → keys or swipe">
              Professional Experience
            </SectionTitle>
            <ExperienceSlots items={ONLINE_EXPERIENCE} />
          </section>

          {/* ══════════════════════════════════════
              PROJECTS
          ══════════════════════════════════════ */}
          <section id="projects" className="section" data-reveal>
            <SectionTitle num={2}>Projects</SectionTitle>

            <div className="grid" data-stagger>
              {visibleProjects.map((project, index) => (
                <div
                  key={project.name}
                  className={index >= lastCountRef.current ? "reveal-instant" : ""}
                >
                  <ProjectCard
                    {...project}
                    index={index}
                    compact={isMobileProjects}
                    onShowArchitecture={() => setArchProject(project)}
                  />
                </div>
              ))}
            </div>

            {allProjects.length > PROJECT_PAGE_SIZE && (
              <div className="projects-pager" ref={pagerRef}>
                <p className="pager-count" aria-live="polite">
                  Showing {visibleCount} of {allProjects.length}
                </p>

                {remainingProjects > 0 && (
                  <button type="button" className="expand-btn" onClick={loadMoreProjects}>
                    Load {nextBatchSize} more ↓
                  </button>
                )}

                {isShowingExtra && (
                  <button type="button" className="pager-less" onClick={collapseProjects}>
                    ↑ Show less
                  </button>
                )}
              </div>
            )}
          </section>

          {/* ══════════════════════════════════════
              EDUCATION
          ══════════════════════════════════════ */}
          <section id="education" className="section" data-reveal>
            <SectionTitle num={3}>Education</SectionTitle>

            {EducationData.map((entry) => (
              <div className="card" key={entry.school} data-reveal="left">
                <p className="edu-dates">{entry.dates}</p>
                <h3 className="edu-school">{entry.school}</h3>
                <p className="edu-degree">{entry.degree}</p>
                <div className="edu-honors">
                  {entry.bullets.map((b) => (
                    <span key={b} className="edu-honor">★ {b}</span>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* ══════════════════════════════════════
              SKILLS
          ══════════════════════════════════════ */}
          <section id="skills" className="section" data-reveal>
            <SectionTitle num={4}>Skills</SectionTitle>

            <div className="skills-grid" data-stagger>
              {Object.entries({
                "Programming": SkillsData.programming,
                "Infrastructure & Systems": SkillsData.infrastructure,
                "Software Development": SkillsData.software,
                "Healthcare & Medical": SkillsData.medical,
                "Soft Skills": SkillsData.soft,
                "Sales & Client Relations": SkillsData.sales,
              }).map(([label, items]) => (
                <div key={label} className="skill-category">
                  <div className="skill-category-label">{label}</div>
                  <BadgeRow items={items} />
                </div>
              ))}
            </div>
          </section>

          {/* ══════════════════════════════════════
              TOOLS
          ══════════════════════════════════════ */}
          <section id="tools" className="section" data-reveal>
            <SectionTitle num={5}>Tools &amp; Platforms</SectionTitle>

            <div className="card" data-reveal="scale">
              <div className="tools-wrap">
                <BadgeRow items={ToolsData} />
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════
              LEADERSHIP
          ══════════════════════════════════════ */}
          <section id="leadership" className="section" data-reveal>
            <SectionTitle num={6}>Leadership &amp; Organizations</SectionTitle>

            <div className="card" data-reveal="right">
              <ul className="leadership-list">
                {Leadership.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* ══════════════════════════════════════
              FOOTER
          ══════════════════════════════════════ */}
          <footer className="footer" data-reveal>
            <div className="footer-inner">
              <span>© {new Date().getFullYear()}</span>
              <div className="footer-dot" />
              <span>{CONTACT.name}</span>
              <div className="footer-dot" />
              <a href={`mailto:${CONTACT.email}`} style={{ color: "var(--cyan)", opacity: 0.7 }}>
                {CONTACT.email}
              </a>
            </div>
          </footer>

        </div>{/* end .content-wrap */}
      </main>

      {archProject && (
        <ArchitectureModal
          project={archProject}
          isDark={isDark}
          onClose={() => setArchProject(null)}
        />
      )}
    </>
  );
}
