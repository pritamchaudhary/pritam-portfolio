"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";

const initialStore = {
  React: { family: "Frontend", level: 2 },
  SQL: { family: "Data", level: 1 },
  Kubernetes: { family: "Platform", level: 1 },
};
const samples = [
  { label: "No changes", input: "React,Frontend,2\nSQL,Data,1\nKubernetes,Platform,1" },
  { label: "One updated skill", input: "React,Frontend,2\nSQL,Data,2\nKubernetes,Platform,1" },
  { label: "Invalid input", input: "React,Frontend,2\nSQL,Unknown,2\nKubernetes,Platform,1" },
];
const families = new Set(["Frontend", "Data", "Platform"]);

function parseInput(input) {
  const lines = input.trim().split(/\r?\n/).filter(Boolean);
  if (!lines.length || lines.length > 8) return { error: "Enter between 1 and 8 rows." };
  const records = {};
  for (const [index, line] of lines.entries()) {
    const parts = line.split(",").map((part) => part.trim());
    if (parts.length !== 3 || !parts[0]) return { error: `Row ${index + 1}: use name,family,level.` };
    const [name, family, levelText] = parts;
    if (!families.has(family)) return { error: `Row ${index + 1}: family must be Frontend, Data, or Platform.` };
    if (!/^[1-5]$/.test(levelText)) return { error: `Row ${index + 1}: level must be 1 to 5.` };
    if (Object.keys(records).some((key) => key.toLowerCase() === name.toLowerCase())) return { error: `Row ${index + 1}: duplicate skill name.` };
    records[name] = { family, level: Number(levelText) };
  }
  return { records };
}

function planRun(input, dryRun, stored) {
  const parsed = parseInput(input);
  const rows = input.trim().split(/\r?\n/).filter(Boolean).length;
  if (parsed.error) return {
    steps: [`Parse ${rows} input row${rows === 1 ? "" : "s"}`, "Validate names, families, and levels", parsed.error, "Stop before changing browser state"],
    result: `Rejected: ${parsed.error} 0 changes applied.`,
    status: "rejected",
  };
  const changes = Object.entries(parsed.records).filter(([name, record]) => stored[name]?.family !== record.family || stored[name]?.level !== record.level);
  const common = [`Parse ${rows} input row${rows === 1 ? "" : "s"}`, "Validate names, families, and levels", "Compare each row with browser state"];
  if (!changes.length) return { steps: [...common, "No new or changed records"], result: "No changes. 0 writes.", status: "unchanged" };
  const count = changes.length;
  if (dryRun) return { steps: [...common, `Preview ${count} change${count === 1 ? "" : "s"} without applying`], result: `Preview: ${count} change${count === 1 ? "" : "s"} planned. 0 writes.`, status: "preview" };
  return {
    steps: [...common, `Apply ${count} change${count === 1 ? "" : "s"} to browser state`],
    result: `Applied: ${count} change${count === 1 ? "" : "s"} in this browser.`,
    status: "applied",
    nextStore: { ...stored, ...parsed.records },
  };
}

export default function EngineeringLab() {
  const [sampleIndex, setSampleIndex] = useState(1);
  const [input, setInput] = useState(samples[1].input);
  const [dryRun, setDryRun] = useState(true);
  const [stored, setStored] = useState(initialStore);
  const [run, setRun] = useState(null);
  const [step, setStep] = useState(-1);
  const reduced = useReducedMotion();
  const running = run !== null && step >= 0 && step < run.steps.length - 1;
  const complete = run !== null && step === run.steps.length - 1;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      if (step === run.steps.length - 2 && run.nextStore) setStored(run.nextStore);
      setStep((current) => current + 1);
    }, reduced ? 80 : 550);
    return () => clearTimeout(timer);
  }, [running, step, reduced, run]);

  function clearRun() { setRun(null); setStep(-1); }
  function choose(index) { setSampleIndex(index); setInput(samples[index].input); clearRun(); }
  function edit(value) { setSampleIndex(-1); setInput(value); clearRun(); }
  function toggleMode() { setDryRun((value) => !value); clearRun(); }
  function reset() { setStored(initialStore); setSampleIndex(1); setInput(samples[1].input); clearRun(); }
  function start() { setRun(planRun(input, dryRun, stored)); setStep(0); }

  const rows = input.split(/\r?\n/).filter(Boolean).slice(0, 8).map((line, index) => {
    const [name = "", family = "", level = ""] = line.split(",").map((part) => part.trim());
    const previous = stored[name];
    const changed = !previous || previous.family !== family || String(previous.level) !== level;
    return { name: name || `Row ${index + 1}`, detail: `${family || "?"} / level ${level || "?"}`, changed, index };
  });

  return <section className="engineering-lab" id="lab" aria-labelledby="lab-title"><div className="container">
    <div className="lab-heading"><div><p className="eyebrow"><i/>ENGINEERING LAB / SKILLUP</p><h2 id="lab-title">Make failure<br/><em>a safe path.</em></h2></div><p>Edit a small skills import and run real validation and comparison in your browser. Preview changes, apply them, then run the same input again to see the repeat result.</p></div>
    <div className="lab-shell"><div className="lab-toolbar"><span><b className="lab-live"/> EDITABLE BROWSER MODEL</span><span>LOCAL DATA / NO SERVER WRITES</span></div><div className="lab-grid">
      <div className="lab-controls"><p className="lab-label">01 / START WITH A SCENARIO</p><div className="lab-scenarios">{samples.map((item, index) => <button type="button" key={item.label} className={index === sampleIndex ? "selected" : ""} aria-pressed={index === sampleIndex} onClick={() => choose(index)}><span>0{index + 1}</span>{item.label}<b aria-hidden="true">{index === sampleIndex ? "●" : "○"}</b></button>)}</div><label className="lab-label lab-input-label" htmlFor="skill-input">02 / EDIT INPUT: NAME,FAMILY,LEVEL</label><textarea id="skill-input" className="lab-input" value={input} onChange={(event) => edit(event.target.value)} maxLength={400} spellCheck="false" rows={4}/><p className="lab-hint">Families: Frontend, Data, Platform. Levels: 1 to 5. Up to 8 rows.</p><p className="lab-label mode-label">03 / CHOOSE MODE</p><button type="button" className="lab-mode" onClick={toggleMode} aria-label={`Mode: ${dryRun ? "dry run" : "simulated apply"}. Change mode`} aria-pressed={!dryRun}><span>DRY RUN</span><b className={dryRun ? "on" : ""}/><span>APPLY</span></button><button type="button" className="lab-run" onClick={start} disabled={running}>{running ? "RUNNING..." : "RUN INPUT"}<span aria-hidden="true">↗</span></button><button type="button" className="lab-reset" onClick={reset} disabled={running}>RESET BROWSER STATE</button></div>
      <div className="lab-output"><div className="lab-output-header"><span>INPUT RECORDS</span><span>STORED SKILLS / {Object.keys(stored).length}</span></div><div className="lab-records">{rows.map((row) => <div key={row.index}><span>0{row.index + 1}</span><strong>{row.name}</strong><em className={row.changed ? "updated" : ""}>{row.detail}</em></div>)}</div><div className="lab-steps" aria-live="polite">{(run?.steps || ["Edit or choose a scenario", "Run to see validation, comparison, and the outcome"]).map((item, index) => <motion.div key={`${index}-${item}`} initial={false} animate={{ opacity: 1 }} className={step === index ? "current" : ""}><span>{step >= index ? run?.status === "rejected" && index >= 2 ? "×" : "✓" : "·"}</span>{item}</motion.div>)}</div><div className={complete ? `lab-result complete ${run.status}` : "lab-result"} role="status" aria-live="polite"><span>{complete ? "RESULT" : "READY"}</span><strong>{complete ? run.result : "Run the input to inspect its outcome."}</strong></div></div>
    </div></div><p className="lab-footnote">Validation and comparison execute on your input in the browser. Apply updates only this browser&apos;s local state. The real SkillUp importer, database locks, and transactions are not connected to this public portfolio. <Link href="/notes/safe-repeatable-imports">Read the engineering note ↗</Link></p>
  </div></section>;
}
