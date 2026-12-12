"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const scenarios = [
  { id: "unchanged", label: "No changes" },
  { id: "changed", label: "One updated skill" },
  { id: "invalid", label: "Invalid input" },
];

function planRun(scenario, dryRun, storedVersion) {
  const common = ["Parse three sample records", "Validate required fields and skill family"];
  if (scenario === "invalid") return {
    steps: [...common, "Invalid family found in SQL record", "Stop before writes; stored data stays intact"],
    result: "Rejected: invalid family. 0 writes.",
    status: "rejected",
    commit: false,
  };
  if (scenario === "unchanged" || storedVersion === 2) return {
    steps: [...common, "Compare incoming records with stored state", "No differences; finish without writes"],
    result: "No changes. 0 writes.",
    status: "unchanged",
    commit: false,
  };
  if (dryRun) return {
    steps: [...common, "Detect SQL v1 to v2 change", "Preview one update; leave stored state untouched"],
    result: "Preview: 1 update planned. 0 writes.",
    status: "preview",
    commit: false,
  };
  return {
    steps: [...common, "Detect SQL v1 to v2 change", "Acquire lock and commit one transaction"],
    result: "Applied: SQL is now v2. 1 write.",
    status: "applied",
    commit: true,
  };
}

export default function EngineeringLab() {
  const [scenarioIndex, setScenarioIndex] = useState(1);
  const [dryRun, setDryRun] = useState(true);
  const [storedVersion, setStoredVersion] = useState(1);
  const [run, setRun] = useState(null);
  const [step, setStep] = useState(-1);
  const reduced = useReducedMotion();
  const scenario = scenarios[scenarioIndex];
  const running = run !== null && step >= 0 && step < run.steps.length - 1;
  const complete = run !== null && step === run.steps.length - 1;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      if (step === run.steps.length - 2 && run.commit) setStoredVersion(2);
      setStep((current) => current + 1);
    }, reduced ? 80 : 550);
    return () => clearTimeout(timer);
  }, [running, step, reduced, run]);

  function choose(index) { setScenarioIndex(index); setRun(null); setStep(-1); }
  function toggleMode() { setDryRun((value) => !value); setRun(null); setStep(-1); }
  function reset() { setStoredVersion(1); setRun(null); setStep(-1); }
  function start() { setRun(planRun(scenario.id, dryRun, storedVersion)); setStep(0); }

  const sqlLabel = scenario.id === "invalid" ? "invalid family" : scenario.id === "changed" ? "incoming v2" : `incoming v${storedVersion}`;
  return <section className="engineering-lab" id="lab" aria-labelledby="lab-title"><div className="container">
    <div className="lab-heading"><div><p className="eyebrow"><i/>ENGINEERING LAB / SKILLUP</p><h2 id="lab-title">Make failure<br/><em>a safe path.</em></h2></div><p>Explore a local model of a repeatable skills import. Choose sample input and a mode, then run it. Try applying the update twice to see why repeatability matters.</p></div>
    <div className="lab-shell"><div className="lab-toolbar"><span><b className="lab-live"/> INTERACTIVE MODEL</span><span>LOCAL SAMPLE DATA / NO SERVER WRITES</span></div><div className="lab-grid">
      <div className="lab-controls"><p className="lab-label">01 / CHOOSE INPUT</p><div className="lab-scenarios">{scenarios.map((item, index) => <button type="button" key={item.id} className={index === scenarioIndex ? "selected" : ""} aria-pressed={index === scenarioIndex} onClick={() => choose(index)}><span>0{index + 1}</span>{item.label}<b aria-hidden="true">{index === scenarioIndex ? "●" : "○"}</b></button>)}</div><p className="lab-label mode-label">02 / CHOOSE MODE</p><button type="button" className="lab-mode" onClick={toggleMode} aria-label={`Mode: ${dryRun ? "dry run" : "simulated apply"}. Change mode`} aria-pressed={!dryRun}><span>DRY RUN</span><b className={dryRun ? "on" : ""}/><span>APPLY</span></button><button type="button" className="lab-run" onClick={start} disabled={running}>{running ? "RUNNING..." : "RUN SAMPLE"}<span aria-hidden="true">↗</span></button><button type="button" className="lab-reset" onClick={reset} disabled={running}>RESET STORED SAMPLE</button></div>
      <div className="lab-output"><div className="lab-output-header"><span>INCOMING SAMPLE</span><span>STORED SQL / v{storedVersion}</span></div><div className="lab-records"><div><span>01</span><strong>React</strong><em>unchanged</em></div><div><span>02</span><strong>SQL</strong><em className={scenario.id === "invalid" ? "invalid" : scenario.id === "changed" ? "updated" : ""}>{sqlLabel}</em></div><div><span>03</span><strong>Kubernetes</strong><em>unchanged</em></div></div><div className="lab-steps" aria-live="polite">{(run?.steps || ["Choose a sample input and mode", "Run to see validation, comparison, and the outcome"]).map((item, index) => <motion.div key={item} initial={false} animate={{ opacity: 1 }} className={step === index ? "current" : ""}><span>{step >= index ? "✓" : "·"}</span>{item}</motion.div>)}</div><div className={complete ? `lab-result complete ${run.status}` : "lab-result"} role="status" aria-live="polite"><span>{complete ? "RESULT" : "READY"}</span><strong>{complete ? run.result : "Run the sample to inspect its outcome."}</strong></div></div>
    </div></div><p className="lab-footnote">This is a browser-only teaching model of import decisions. It does not execute SkillUp code, connect to a database, or reproduce production performance.</p>
  </div></section>;
}
