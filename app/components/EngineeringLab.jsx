"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const scenarios = [
  { id: "unchanged", label: "No changes", rows: ["React / unchanged", "SQL / unchanged", "Kubernetes / unchanged"] },
  { id: "changed", label: "One updated skill", rows: ["React / unchanged", "SQL / updated", "Kubernetes / unchanged"] },
  { id: "invalid", label: "Invalid input", rows: ["React / unchanged", "SQL / invalid family", "Kubernetes / unchanged"] },
];

function getSteps(scenario, dryRun) {
  if (scenario === "invalid") return ["Parse incoming skills", "Validate job family mapping", "Invalid mapping detected", "Roll back transaction · 0 writes"];
  if (scenario === "unchanged") return ["Parse incoming skills", "Compare against stored version", "No changes detected", "Finish without writes"];
  return ["Parse incoming skills", "Detect one changed record", "Acquire advisory lock", dryRun ? "Dry run · report 1 planned update, 0 writes" : "Commit transaction · 1 record updated"];
}

export default function EngineeringLab() {
  const [scenarioIndex, setScenarioIndex] = useState(1);
  const [dryRun, setDryRun] = useState(true);
  const [step, setStep] = useState(-1);
  const reduced = useReducedMotion();
  const scenario = scenarios[scenarioIndex];
  const steps = getSteps(scenario.id, dryRun);

  useEffect(() => {
    if (step < 0 || step >= steps.length - 1) return;
    const timer = setTimeout(() => setStep((current) => current + 1), reduced ? 80 : 650);
    return () => clearTimeout(timer);
  }, [step, steps.length, reduced]);

  const running = step >= 0 && step < steps.length - 1;
  const complete = step === steps.length - 1;
  function choose(index) { setScenarioIndex(index); setStep(-1); }
  function toggleMode() { setDryRun((value) => !value); setStep(-1); }

  return <section className="engineering-lab" id="lab" aria-labelledby="lab-title"><div className="container">
    <div className="lab-heading"><div><p className="eyebrow"><i/>ENGINEERING LAB / SKILLUP</p><h2 id="lab-title">Make failure<br/><em>a safe path.</em></h2></div><p>Try a small simulation of the idempotent skills importer described in my resume. It shows how change detection, validation, and transactions shape the result.</p></div>
    <div className="lab-shell"><div className="lab-toolbar"><span><b className="lab-live"/> INTERACTIVE SIMULATION</span><span>NO PRODUCTION DATA</span></div><div className="lab-grid">
      <div className="lab-controls"><p className="lab-label">01 / CHOOSE INPUT</p><div className="lab-scenarios">{scenarios.map((item, index) => <button type="button" key={item.id} className={index === scenarioIndex ? "selected" : ""} aria-pressed={index === scenarioIndex} onClick={() => choose(index)}><span>0{index + 1}</span>{item.label}<b>{index === scenarioIndex ? "●" : "○"}</b></button>)}</div><p className="lab-label mode-label">02 / CHOOSE MODE</p><button type="button" className="lab-mode" onClick={toggleMode} aria-pressed={dryRun}><span>DRY RUN</span><b className={dryRun ? "on" : ""}/><span>APPLY</span></button><button type="button" className="lab-run" onClick={() => setStep(0)} disabled={running}>{running ? "RUNNING…" : "RUN SIMULATION"}<span>↗</span></button></div>
      <div className="lab-output"><div className="lab-output-header"><span>IMPORTER / SAMPLE INPUT</span><span>{dryRun ? "PREVIEW MODE" : "SIMULATED APPLY"}</span></div><div className="lab-records">{scenario.rows.map((row, index) => <div key={row}><span>0{index + 1}</span><strong>{row.split(" / ")[0]}</strong><em className={row.includes("invalid") ? "invalid" : row.includes("updated") ? "updated" : ""}>{row.split(" / ")[1]}</em></div>)}</div><div className="lab-steps" aria-live="polite">{steps.map((item, index) => <motion.div key={item} initial={false} animate={{ opacity: 1 }} className={step === index ? "current" : ""}><span>{step >= index ? "✓" : "·"}</span>{item}</motion.div>)}</div><div className={complete ? "lab-result complete" : "lab-result"}><span>{complete ? "RESULT" : "READY"}</span><strong>{complete ? steps[steps.length - 1] : "Select a scenario and run the simulation."}</strong></div></div>
    </div></div><p className="lab-footnote">Illustrative interaction based on the resume description of SkillUp. The sample records and execution are local to this page.</p>
  </div></section>;
}
