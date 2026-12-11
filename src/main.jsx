import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Terminal,
  Code2, Database, Smartphone, Globe, Cpu, Layers, ExternalLink,
  MapPin, GraduationCap, Sparkles, ChevronRight, Activity
} from "lucide-react";
import "./styles.css";
import {ThemeProvider, useTheme} from "./theme/ThemeContext";
import ThemeCustomizer from "./theme/ThemeCustomizer";
import {ThemeBackground, ThemeCursor, SectionTransitions} from "./theme/ThemeEffects";
import "./theme/theme.css";

const githubUrl = "https://github.com/Mx4g3";

const projects = [
  {
    number: "01",
    name: "Build Student Survival System",
    type: "STUDENT PRODUCTIVITY",
    description: "A desktop application concept for managing assignments, deadlines, grades, and academic progress—keeping the next deadline in sight.",
    stack: ["HTML", "Python", "JavaScript", "PLpgSQL"],
    status: "PUBLIC REPOSITORY",
    url: `${githubUrl}/Build-Student-Survival-System`,
    accent: "green"
  },
  {
    number: "02",
    name: "SecureVault",
    type: "DOCUMENT MANAGEMENT",
    description: "A PHP and MySQL document vault with file uploads and email verification, organized into separate frontend, backend, and database folders.",
    stack: ["PHP", "MySQL", "Python", "PowerShell", "JavaScript"],
    status: "PUBLIC REPOSITORY",
    url: `${githubUrl}/SecureVault`,
    accent: "purple"
  }
];

const skills = [
  { name: "React", category: "FRONTEND", icon: Code2 },
  { name: "JavaScript", category: "LANGUAGE", icon: Code2 },
  { name: "PHP", category: "BACKEND", icon: Terminal },
  { name: "MySQL", category: "DATABASE", icon: Database },
  { name: "React Native", category: "MOBILE", icon: Smartphone },
  { name: "HTML / CSS", category: "WEB", icon: Globe },
  { name: "Git & GitHub", category: "TOOLS", icon: Layers },
  { name: "AI Integration", category: "EXPLORING", icon: Cpu }
];

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

function BootScreen({ onComplete }) {
  const [line, setLine] = useState(0);
  const lines = [
    "INITIALIZING ROBERT MAHINAY...",
    "LOADING DEVELOPER MODULES...",
    "CHECKING BUG DATABASE... TOO MANY TO COUNT.",
    "ESTABLISHING CONNECTION...",
    "WELCOME TO THE PORTFOLIO."
  ];
  useEffect(() => {
    const timers = lines.map((_, i) => setTimeout(() => setLine(i + 1), 360 + i * 420));
    const done = setTimeout(onComplete, 2900);
    return () => { timers.forEach(clearTimeout); clearTimeout(done); };
  }, []);
  return (
    <motion.div className="boot-screen" exit={{ opacity: 0, scale: 1.02, filter: "blur(12px)" }} transition={{ duration: 0.7 }}>
      <div className="boot-card">
        <div className="boot-mark"><Terminal size={22}/> <span>BOOT_SEQUENCE.exe</span></div>
        <div className="boot-lines">
          {lines.slice(0, line).map((item, i) => <motion.p key={item} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}><b>[ OK ]</b> {item}</motion.p>)}
        </div>
        <div className="boot-progress"><motion.span initial={{ width: "0%" }} animate={{ width: `${line * 20}%` }} transition={{ duration: .25 }}/></div>
        <div className="boot-foot"><span>SYSTEM STATUS: ONLINE</span><span>{Math.min(line * 20, 100)}%</span></div>
      </div>
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Skills", "Projects", "Journey", "Contact"];
  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <a className="brand" href="#home"><span className="brand-bracket">[</span>R<span className="brand-dot">.</span>M<span className="brand-bracket">]</span></a>
        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map((link, i) => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}><small>0{i + 1}</small>{link}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>LET'S TALK <ArrowUpRight size={14}/></a>
        </div>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      </nav>
    </header>
  );
}

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number} //</span><span>{children}</span><i/></div>;
}

function Hero() {
  const [typed, setTyped] = useState("");
  const phrase = "I don't fix bugs, i create new ones and call them features";
  const {reduced} = useTheme();
  useEffect(() => {
    if (reduced) { setTyped(phrase); return; }
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setTyped(phrase.slice(0, i));
      if (i >= phrase.length) clearInterval(timer);
    }, 65);
    return () => clearInterval(timer);
  }, [reduced]);
  return (
    <section className="hero container" id="home">
      <div className="hero-grid"/>
      <div className="hero-content">
        <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
          <span className="pulse-dot"/> AVAILABLE FOR LEARNING & OPPORTUNITIES
        </motion.div>
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}>HELLO, WORLD. I'M</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4, duration: .8 }}>
          RO<span className="outline-word">BERT</span><span className="green">.</span><br/>
          <span className="hero-sub">MAHINAY<span className="blink">_</span></span>
        </motion.h1>
        <div className="typed-line"><span className="prompt">&gt;</span> {typed}<span className="typing-cursor">▍</span></div>
        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
          BSIT student. Developer in progress. Professional bug negotiator.
          Turning ideas into digital experiences, one commit at a time.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }}>
          <a className="button button-primary" href="#projects">EXPLORE MY WORK <ArrowUpRight size={17}/></a>
          <a className="button button-ghost" href="#contact">CONTACT ME <Mail size={16}/></a>
          <a className="button button-ghost" href={githubUrl} target="_blank" rel="noopener noreferrer">GITHUB <Github size={16}/></a>
        </motion.div>
        <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 }}>
          <span><MapPin size={14}/> PHILIPPINES</span><span><Activity size={14}/> STATUS: LEARNING_MODE</span>
        </motion.div>
      </div>
      <motion.div className="hero-terminal" initial={{ opacity: 0, x: 35, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ delay: .8, duration: .8 }}>
        <div className="terminal-top"><div className="terminal-dots"><i/><i/><i/></div><span>developer@robert:~</span><span className="terminal-live">LIVE</span></div>
        <div className="terminal-body">
          <p><span className="term-purple">const</span> developer = {'{'}</p>
          <p className="indent"><span className="term-blue">name</span>: <span className="term-yellow">'Robert Mahinay'</span>,</p>
          <p className="indent"><span className="term-blue">role</span>: <span className="term-yellow">'BSIT Student'</span>,</p>
          <p className="indent"><span className="term-blue">focus</span>: [</p>
          <p className="indent2"><span className="term-yellow">'Web Development'</span>,</p>
          <p className="indent2"><span className="term-yellow">'Problem Solving'</span>,</p>
          <p className="indent2"><span className="term-yellow">'Building Cool Stuff'</span></p>
          <p className="indent">],</p>
          <p className="indent"><span className="term-blue">coffee</span>: <span className="term-orange">Infinity</span>,</p>
          <p className="indent"><span className="term-blue">bugsFixed</span>: <span className="term-green">"eventually"</span></p>
          <p>{'}'};</p>
          <div className="terminal-divider"/>
          <p><span className="term-green">➜</span> <span className="term-muted">npm run make-it-work</span></p>
          <p className="term-success">✓ Build completed. Somehow.</p>
        </div>
        <div className="terminal-bottom"><span>UTF-8</span><span>JAVASCRIPT</span><span>Ln 14, Col 02</span></div>
      </motion.div>
      <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      <div className="hero-index">001 <span>—</span> 006</div>
    </section>
  );
}

function About() {
  return (
    <section className="section container" id="about">
      <SectionLabel number="01">ABOUT THE DEVELOPER</SectionLabel>
      <div className="about-grid">
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p className="section-kicker">A LITTLE CONTEXT<span className="green">.</span></p>
          <h2>Curious mind.<br/><span className="muted">Builder mindset.</span></h2>
        </motion.div>
        <motion.div className="about-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p>I'm a Bachelor of Science in Information Technology student who enjoys exploring how technology can solve real-world problems. I work across web and mobile development, databases, and emerging AI-powered ideas.</p>
          <p>I learn by building, testing, breaking things, and figuring out why they broke. This portfolio is my evolving record of projects, experiments, and progress.</p>
          <div className="about-stats">
            <div><strong>01<span>+</span></strong><small>IDEAS TO BUILD</small></div>
            <div><strong>∞</strong><small>BUGS TO DEFEAT</small></div>
            <div><strong>24/7</strong><small>LEARNING MODE</small></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <SectionLabel number="02">TECH ARSENAL</SectionLabel>
        <div className="section-heading-row"><div><p className="section-kicker">TOOLS OF THE TRADE<span className="green">.</span></p><h2>My current <span className="muted">loadout.</span></h2></div><span className="side-note">ALWAYS UPGRADING <Sparkles size={15}/></span></div>
        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return <motion.div className="skill-card" key={skill.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}>
              <div className="skill-icon"><Icon size={21}/></div><div><h3>{skill.name}</h3><small>{skill.category}</small></div><ChevronRight className="skill-arrow" size={17}/>
            </motion.div>;
          })}
        </div>
        <p className="skill-footnote"><span className="green">NOTE:</span> This is a working snapshot, not a claim of expert-level proficiency. The stack grows as the projects grow.</p>
      </div>
    </section>
  );
}

function Projects() {
  const [repositoryList, setRepositoryList] = useState(projects);
  const [syncStatus, setSyncStatus] = useState("loading");
  useEffect(() => {
    let active = true;
    let running = false;
    let controller;
    const refresh = async () => {
      if (running || document.hidden) return;
      running = true;
      controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const repositories = [];
        for (let page = 1; ; page++) {
          const response = await fetch(`https://api.github.com/users/Mx4g3/repos?type=owner&sort=updated&per_page=100&page=${page}`, {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" }
          });
          if (!response.ok) throw new Error("GitHub unavailable");
          const batch = await response.json();
          if (!Array.isArray(batch)) throw new Error("Invalid repository list");
          repositories.push(...batch);
          if (batch.length < 100) break;
        }
        if (!active) return;
        setRepositoryList(repositories.map((repo, i) => ({
          number: String(i + 1).padStart(2, "0"),
          name: repo.name.replace(/[-_]/g, " "),
          type: repo.fork ? "FORKED PROJECT" : "GITHUB PROJECT",
          description: repo.description || "Explore the source code and project details on GitHub.",
          stack: [repo.language, ...(repo.topics || [])].filter(Boolean),
          status: repo.archived ? "ARCHIVED" : "PUBLIC REPOSITORY",
          url: repo.html_url,
          accent: ["green", "purple", "blue"][i % 3]
        })));
        setSyncStatus("success");
      } catch {
        if (active) setSyncStatus("error");
      } finally {
        clearTimeout(timeout);
        running = false;
      }
    };
    refresh();
    const interval = setInterval(refresh, 5 * 60 * 1000);
    return () => { active = false; clearInterval(interval); controller?.abort(); };
  }, []);
  return (
    <section className="section container" id="projects">
      <SectionLabel number="03">FEATURED PROJECT & GITHUB BUILDS</SectionLabel>
      <article className="project-card green featured-project">
        <div className="project-number"><Cpu size={23}/></div>
        <div className="project-main">
          <div className="project-topline"><span>FEATURED PROJECT</span><span className="project-status">CAPSTONE CONCEPT</span></div>
          <h3>GEOFIN360<span className="green">.</span></h3>
          <p>A digital credit investigation concept for Filipino retail dealers, combining application management, geolocation verification, agent routing, and credit scoring.</p>
          <div className="tag-list">{["React", "PHP", "MySQL", "AI", "Geolocation"].map(tag => <span key={tag}>{tag}</span>)}</div>
          <a className="project-source-link" href="#contact">ASK ME ABOUT THIS PROJECT <Mail size={16}/></a>
        </div>
        <div className="project-symbol" aria-hidden="true"><Globe size={48}/></div>
      </article>
      <div className="section-heading-row"><h2>Things I've been <span className="muted">building.</span></h2><a className="github-profile-link" href={githubUrl} target="_blank" rel="noopener noreferrer"><Github size={17}/> @Mx4g3 <ArrowUpRight size={16}/></a></div>
      <div className="projects-list">
        {repositoryList.map((project) => <motion.article className={`project-card ${project.accent}`} key={project.url} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65 }}>
          <div className="project-number">{project.number}</div>
          <div className="project-main">
            <div className="project-topline"><span>{project.type}</span><span className="project-status"><i/> {project.status}</span></div>
            <h3>{project.name}<span className="green">.</span></h3>
            <p>{project.description}</p>
            <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
            <a className="project-source-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} source on GitHub`}><Github size={16}/> VIEW SOURCE <ArrowUpRight size={16}/></a>
          </div>
          <div className="project-symbol" aria-hidden="true"><Code2 size={48}/></div>
        </motion.article>)}
      </div>
      <p className="projects-note" role="status">{syncStatus === "loading" ? "Checking GitHub for the latest projects…" : syncStatus === "error" ? "GitHub is unavailable right now. Showing the last available projects; we’ll try again shortly." : repositoryList.length ? `${repositoryList.length} public repositories. Updated automatically from GitHub.` : "No public repositories yet. New public projects will appear here automatically."} <a href={`${githubUrl}?tab=repositories`} target="_blank" rel="noopener noreferrer">View on GitHub <ExternalLink size={12}/></a></p>
    </section>
  );
}

function Journey() {
  return (
    <section className="section section-alt" id="journey">
      <div className="container">
        <SectionLabel number="04">DEVELOPMENT LOG</SectionLabel>
        <div className="journey-grid">
          <div><p className="section-kicker">THE PROCESS<span className="green">.</span></p><h2>Still learning.<br/><span className="muted">Still shipping.</span></h2><p className="journey-intro">Every project adds another tool, lesson, and occasionally a new reason to question semicolons.</p></div>
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-dot active"/><small>NOW</small><h3>Building & exploring</h3><p>Developing academic and personal projects across web, mobile, database, and AI-assisted systems.</p></div>
            <div className="timeline-item"><span className="timeline-dot"/><small>ONGOING</small><h3>BS Information Technology</h3><p>Learning the foundations of software development, systems analysis, databases, and information security.</p><span className="timeline-tag"><GraduationCap size={13}/> EDUCATION</span></div>
            <div className="timeline-item"><span className="timeline-dot"/><small>NEXT</small><h3>What's next?</h3><p>More projects, deeper skills, better architecture, and new challenges to solve.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "mahinayrobert66@gmail.com";
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };
  return (
    <section className="section container contact-section" id="contact">
      <SectionLabel number="05">ESTABLISH CONNECTION</SectionLabel>
      <div className="contact-box">
        <div className="contact-noise"/>
        <p className="section-kicker">HAVE A PROJECT IN MIND?<span className="green">.</span></p>
        <h2>Let's build<br/><span className="green">something</span> useful.</h2>
        <p className="contact-copy">Have an opportunity, collaboration, or interesting idea? My inbox is open. Let's talk.</p>
        <div className="contact-details">
          <a href={`mailto:${email}`}><Mail size={18}/><span><small>PERSONAL EMAIL</small>{email}</span></a>
          <a href="mailto:robertmahinay@wvsu.edu.ph"><Mail size={18}/><span><small>UNIVERSITY EMAIL</small>robertmahinay@wvsu.edu.ph</span></a>
          <a href="tel:+639453224088"><Smartphone size={18}/><span><small>GLOBE</small>09453224088</span></a>
          <a href="tel:+639917584481"><Smartphone size={18}/><span><small>DITO</small>09917584481</span></a>
        </div>
        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${email}`}>SEND A MESSAGE <ArrowUpRight size={17}/></a>
          <button className="button button-ghost" onClick={copyEmail}>{copied ? "COPIED!" : "COPY EMAIL"} <Mail size={16}/></button>
        </div>
        <div className="contact-terminal"><span className="green">robert@portfolio:~$</span> ./start_a_conversation.sh <span className="typing-cursor">▍</span></div>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-bracket">[</span>R<span className="brand-dot">.</span>M<span className="brand-bracket">]</span></a><span>DESIGNED & BUILT WITH CURIOSITY (AND A FEW BUGS).</span><a className="github-profile-link" href={githubUrl} target="_blank" rel="noopener noreferrer"><Github size={16}/> GITHUB / Mx4g3 <ArrowUpRight size={14}/></a><a href="#home">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} ROBERT MAHINAY. ALL SYSTEMS NOMINAL.</small></div></footer>;
}

function App() {
  const [booted, setBooted] = useState(false);
  const {reduced: reduceMotion, settings} = useTheme();
  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({ duration: settings.animation === "high" ? 1.5 : 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    let rafId;
    const raf = time => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
    rafId = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(rafId); lenis.destroy(); };
  }, [reduceMotion, settings.animation]);
  return <><AnimatePresence>{!booted && <BootScreen onComplete={() => setBooted(true)}/>}</AnimatePresence>
    <div className="app-shell"><ThemeBackground/><div className="scanlines"/><Navbar/><main><Hero/><About/><Skills/><Projects/><Journey/><Contact/></main><Footer/></div><ThemeCursor/><SectionTransitions/><ThemeCustomizer/>
  </>;
}

const root = import.meta.hot?.data.root ?? createRoot(document.getElementById("root"));
if (import.meta.hot) import.meta.hot.data.root = root;
root.render(<React.StrictMode><ThemeProvider><App/></ThemeProvider></React.StrictMode>);
