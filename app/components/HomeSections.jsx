import Image from "next/image";
import portrait from "@/assets/profile-img.png";
import { projects } from "@/app/data/projects";
import { notes } from "@/app/data/notes";
import Reveal from "./Reveal";
import Arrow from "./Arrow";

const github = "https://github.com/pritamchaudhary";
const workStories = [
  { id: "01 / PLATFORM", title: "SkillUp", body: "Primary engineer on a three-person team taking an internal learning platform from prototype to production. Built learner and admin flows around missions, proof review, and rewards, with transactional data updates and a Kubernetes delivery pipeline.", tags: ["React + Vite", "Node.js + Express", "PostgreSQL", "Kubernetes + Helm"] },
  { id: "02 / AI SYSTEMS", title: "Memora", body: "Built MCP-based integrations for an enterprise knowledge platform. The Python and React system links answers to evidence, checks access and source freshness before reuse, and serves both a web interface and AI clients.", tags: ["Python + FastAPI", "React", "MCP", "PostgreSQL + pgvector"] },
  { id: "03 / DATA", title: "Analytics pipelines", body: "Developed BigQuery ETL/ELT pipelines and orchestrated them with Airflow DAGs to turn raw data into analytics-ready tables through scheduled, dependency-aware workflows.", tags: ["BigQuery", "Apache Airflow", "SQL"] },
];
const capabilities = [
  { id: "01", title: "Interfaces", detail: "React, Next.js, Vite, TypeScript, Tailwind CSS, Sass, Framer Motion" },
  { id: "02", title: "APIs & AI", detail: "Node.js, Express, Python, FastAPI, Pydantic, REST, Model Context Protocol" },
  { id: "03", title: "Data systems", detail: "PostgreSQL, Sequelize, Psycopg, pgvector, MongoDB, BigQuery, Airflow" },
  { id: "04", title: "Delivery & quality", detail: "Docker, Kubernetes, Helm, Jenkins, Vault, S3, Jest, Vitest, Playwright" },
];

function Heading({ index, title, aside }) { return <div className="section-heading"><div><p className="eyebrow"><i />{index}</p><h2>{title}</h2></div>{aside && <p className="section-aside">{aside}</p>}</div>; }

export function Work() {
  return <section id="work" className="section work-section"><div className="container">
    <Reveal><Heading index="01 / SELECTED WORK" title={<>Proof in the <em>building.</em></>} aside="Products designed, engineered, and shipped from idea to interface."/></Reveal>
    <div className="projects">{projects.map((p, i) => <Reveal key={p.id} className="project" delay={i * 0.05}>
      <div className={`project-art ${p.tone}`}><span className="project-counter">{p.id} / PROJECT</span><div className="browser"><div className="browser-top"><span/><span/><span/><i>{p.slug}.app</i></div><Image src={p.image} alt={p.imageAlt || `${p.name} website screenshot`} width={1200} height={700} sizes="(max-width: 800px) 100vw, 55vw"/></div><span className="project-big-number">{p.id}</span></div>
      <div className="project-content"><div className="project-type"><span>FULL STACK</span><span>{p.category}</span></div><div><h3>{p.name}<span>.</span></h3><p>{p.description}</p><div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div><div className="project-links"><a className="case-link" href={`/projects/${p.slug}`}>EXPLORE CASE STUDY <Arrow /></a><a href={p.code} target="_blank" rel="noopener noreferrer">SOURCE <Arrow /></a>{p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">LIVE <Arrow /></a>}</div></div>
    </Reveal>)}</div><Reveal><a className="all-projects" href={github} target="_blank" rel="noopener noreferrer">MORE EXPERIMENTS ON GITHUB <Arrow /></a></Reveal>
  </div></section>;
}

export function Experience() { return <section id="experience" className="section experience-section"><div className="container"><Reveal><Heading index="02 / IN PRODUCTION" title={<>Beyond the <em>browser.</em></>} aside="Recent work at American Express, from interface to infrastructure."/></Reveal><div className="experience-grid"><Reveal className="employer"><span className="micro">CURRENTLY AT</span><h3>American<br/>Express<span>.</span></h3><p>Data Engineering Apprentice<br/>Jan 2026 - Present<br/>Gurugram, India</p><div className="employer-stamp">AXP <Arrow /></div></Reveal><div className="stories">{workStories.map(s => <Reveal className="story" key={s.id}><span className="story-index">{s.id}</span><div><h3>{s.title}</h3><p>{s.body}</p><div className="story-tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div></div><Arrow /></Reveal>)}</div></div></div></section>; }

export function About() { return <section id="about" className="section about-section"><div className="container"><Reveal><Heading index="03 / THE PERSON BEHIND THE CODE" title={<>Curious by <em>default.</em></>}/></Reveal><div className="about-grid"><Reveal className="portrait-card"><div className="portrait"><Image src={portrait} alt="Pritam Kumar" fill loading="eager" sizes="(max-width: 800px) 80vw, 30vw"/></div><div className="portrait-caption">PRITAM KUMAR <span>↗</span> ENGINEER & BUILDER</div></Reveal><div className="about-text"><Reveal><p className="about-lead">I like owning the whole problem — from the first sketch to the system running in production.</p><p>At American Express, that has meant shipping an internal learning platform, building AI knowledge integrations, and making data pipelines dependable. Outside work, I explore useful products through full stack projects and creative interfaces.</p><a className="about-resume" href="/pritam-resume.pdf" target="_blank" rel="noopener noreferrer">MORE ABOUT ME <Arrow /></a></Reveal><Reveal className="about-facts"><div><span>EDUCATION</span><strong>B.Tech, Computer Science<br/>VIT Bhopal · 2025</strong></div><div><span>CERTIFICATION</span><strong>AWS Certified<br/>Cloud Practitioner</strong></div></Reveal></div></div></div></section>; }

export function Toolkit() { return <section id="toolkit" className="toolkit-section"><div className="container"><Reveal><p className="eyebrow"><i/>04 / TOOLKIT</p><div className="toolkit-head"><h2>Where I make<br/><em>things happen.</em></h2><p>A flexible stack shaped by the problem, with equal attention to usability and reliability.</p></div></Reveal><div className="capabilities">{capabilities.map(c => <Reveal className="capability" key={c.id}><span>{c.id}</span><h3>{c.title}</h3><p>{c.detail}</p><Arrow /></Reveal>)}</div></div></section>; }

export function Notes() {
  return <section id="notes" className="notes-section"><div className="container"><Reveal><div className="notes-head"><div><p className="eyebrow"><i/>FROM THE BUILD LOG</p><h2>Ideas worth<br/><em>writing down.</em></h2></div><p>A closer look at engineering patterns behind the work.</p></div></Reveal><div className="note-grid">{notes.map((note) => <Reveal key={note.slug}><a href={`/notes/${note.slug}`} className="note-card"><div className="note-top"><span>{note.topic}</span><span>{note.readingTime}</span></div><div className="note-glyph" aria-hidden="true">{note.glyph}</div><div><h3>{note.title}</h3><p>{note.description}</p></div><div className="note-bottom"><span>READ NOTE / {note.number}</span><Arrow /></div></a></Reveal>)}</div></div></section>;
}
