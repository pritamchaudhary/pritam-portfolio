"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const systems = [
  {
    name: "SkillUp",
    label: "LEARNING PLATFORM",
    summary: "A learning product that connects a polished employee experience to dependable data, rewards, and delivery systems.",
    nodes: [
      { icon: "01", title: "Experience", stack: "React", detail: "Missions, progress, certificates, and a guided career journey." },
      { icon: "02", title: "Application", stack: "Node.js + Express", detail: "Authenticated APIs, role based access, and business rules." },
      { icon: "03", title: "Data integrity", stack: "PostgreSQL", detail: "Transactional rewards and an idempotent skills framework importer." },
      { icon: "04", title: "Delivery", stack: "OpenShift + Helm", detail: "Container deployment across two data centers with CI/CD." },
    ],
    principles: ["Transactions for exact-once rewards", "Advisory locks for safe imports", "SSO and role based access", "Automated deployment"],
  },
  {
    name: "Memora",
    label: "ENTERPRISE AI MEMORY",
    summary: "A knowledge layer that helps copilots reuse evidence and refresh it when the underlying source changes.",
    nodes: [
      { icon: "01", title: "Copilots", stack: "ChatGPT + Copilot", detail: "AI clients ask for relevant internal knowledge." },
      { icon: "02", title: "MCP layer", stack: "Model Context Protocol", detail: "Integrations translate requests and connect tools to sources." },
      { icon: "03", title: "Knowledge", stack: "Jira + Confluence + GitHub", detail: "Enterprise content is retrieved with supporting evidence." },
      { icon: "04", title: "Memory", stack: "Persistent storage", detail: "Stored facts can be reused and refreshed as sources change." },
    ],
    principles: ["Evidence alongside answers", "Reuse before repeated retrieval", "Stale knowledge detection", "Source aware refresh"],
  },
];

export default function SystemExplorer() {
  const [systemIndex, setSystemIndex] = useState(0);
  const [nodeIndex, setNodeIndex] = useState(0);
  const reduced = useReducedMotion();
  const system = systems[systemIndex];
  function chooseSystem(index) { setSystemIndex(index); setNodeIndex(0); }
  return <section className="systems-section" id="systems"><div className="container">
    <div className="systems-head"><div><p className="eyebrow"><i/>02B / UNDER THE HOOD</p><h2>Built to <em>hold up.</em></h2></div><p>Explore how the pieces fit together. Select a platform, then a layer.</p></div>
    <div className="system-shell"><div className="system-topbar"><div className="system-tabs" role="tablist" aria-label="System architecture">{systems.map((item, index) => <button key={item.name} type="button" role="tab" aria-selected={index === systemIndex} className={index === systemIndex ? "selected" : ""} onClick={() => chooseSystem(index)}>{item.name}<span> / 0{index + 1}</span></button>)}</div><span>INTERACTIVE SYSTEM MAP ↗</span></div>
      <AnimatePresence mode="wait"><motion.div key={system.name} className="system-body" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? {} : { opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
        <div className="system-lead"><span>{system.label}</span><h3>{system.name}<i>.</i></h3><p>{system.summary}</p></div>
        <div className="system-flow" aria-label={`${system.name} architecture layers`}>{system.nodes.map((node, index) => <button type="button" key={node.title} className={index === nodeIndex ? "system-node active" : "system-node"} onClick={() => setNodeIndex(index)} aria-pressed={index === nodeIndex}><span className="node-number">{node.icon}</span><strong>{node.title}</strong><small>{node.stack}</small>{index < system.nodes.length - 1 && <b aria-hidden="true">→</b>}</button>)}</div>
        <div className="system-detail"><span>SELECTED LAYER / {system.nodes[nodeIndex].icon}</span><p>{system.nodes[nodeIndex].detail}</p><div>{system.principles.map((item) => <span key={item}>✳ {item}</span>)}</div></div>
      </motion.div></AnimatePresence>
    </div>
  </div></section>;
}
