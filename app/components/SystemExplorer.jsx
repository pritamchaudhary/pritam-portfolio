"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const systems = [
  {
    name: "SkillUp",
    label: "LEARNING PLATFORM",
    summary: "A learning platform where missions, certificate review, and points share one accountable workflow.",
    nodes: [
      { icon: "01", title: "Experience", stack: "React + Vite", detail: "Learner and admin interfaces cover missions, progress, proof review, leaderboards, and reporting." },
      { icon: "02", title: "Application", stack: "Express + Sequelize", detail: "REST APIs apply authentication, role checks, and the rules that connect reviews to progress." },
      { icon: "03", title: "Trusted state", stack: "PostgreSQL + encrypted storage", detail: "Transactions protect reward updates; certificate files live in encrypted object storage with access checks." },
      { icon: "04", title: "Delivery", stack: "Jenkins + Helm", detail: "Automated checks feed container releases to a Kubernetes platform with health probes and scaling." },
    ],
    principles: ["Transactional reward updates", "Dry runs and locks for imports", "SSO and server-side roles", "Tested deployment pipeline"],
  },
  {
    name: "Memora",
    label: "ENTERPRISE AI MEMORY",
    summary: "A governed knowledge layer that connects AI clients to evidence without treating similarity as permission.",
    nodes: [
      { icon: "01", title: "Interfaces", stack: "React + AI clients", detail: "A web experience and MCP-connected clients ask for governed context through shared services." },
      { icon: "02", title: "Services", stack: "FastAPI + MCP", detail: "REST and MCP interfaces share retrieval, authorization, and knowledge lifecycle logic." },
      { icon: "03", title: "Evidence", stack: "Jira + Confluence + GitHub", detail: "Source adapters bring in permitted documents and attach provenance to useful facts." },
      { icon: "04", title: "Memory", stack: "PostgreSQL + pgvector", detail: "Stored versions and source dependencies help decide when knowledge can be reused or needs revalidation." },
    ],
    principles: ["Permission before reuse", "Facts linked to evidence", "Source-aware revalidation", "Vector search is a candidate signal"],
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
