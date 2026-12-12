"use client";

import { useEffect, useState } from "react";
import styles from "./ask-work.module.css";

const prompts = [
  "What did you build at American Express?",
  "How does the Real Estate project work?",
  "Which projects show full stack skills?",
];

export default function AskWork() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [aiEnabled, setAiEnabled] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/ask", { cache: "no-store" }).then((response) => response.json()).then((data) => { if (active) setAiEnabled(Boolean(data.aiEnabled)); }).catch(() => {});
    return () => { active = false; };
  }, []);

  async function ask(value) {
    const next = value.trim();
    if (next.length < 4 || pending) return;
    setQuestion(next);
    setPending(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: next }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The answer could not be loaded.");
      setResult(data);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "The answer could not be loaded.");
    } finally {
      setPending(false);
    }
  }

  return <section className={styles.section} id="ask" aria-labelledby="ask-title"><div className={styles.inner}>
    <div className={styles.intro}><p className={styles.eyebrow}>01B / PORTFOLIO GUIDE</p><h2 id="ask-title">Ask about<br/><em>the work.</em></h2><p>Explore the projects and engineering decisions through a short, source-linked answer.</p><span>Answers use only public portfolio facts.</span></div>
    <div className={styles.panel}><div className={styles.panelTop}><span>ASK A QUESTION</span><span>{aiEnabled ? "NVIDIA AI READY" : "CURATED ANSWERS"}</span></div><form onSubmit={(event) => { event.preventDefault(); ask(question); }}><label htmlFor="work-question">What would you like to know?</label><div className={styles.inputRow}><input id="work-question" value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={240} placeholder="Ask about a project, stack, or engineering choice"/><button type="submit" disabled={pending || question.trim().length < 4}>{pending ? "THINKING" : "ASK"}<span aria-hidden="true">↗</span></button></div></form><div className={styles.prompts}>{prompts.map((prompt) => <button type="button" key={prompt} disabled={pending} onClick={() => ask(prompt)}>{prompt}</button>)}</div>
      <div className={styles.answer} role="status" aria-live="polite">{error ? <p className={styles.error}>{error}</p> : pending ? <p>Finding the most relevant public work...</p> : result ? <><div className={styles.answerTop}><span>{result.mode === "ai" ? "NVIDIA AI ANSWER" : "CURATED PORTFOLIO ANSWER"}</span><span>VERIFY WITH SOURCES ↘</span></div><p>{result.answer}</p>{result.notice && <small>{result.notice}</small>}<div className={styles.sources}>{result.sources.map((source) => <a href={source.href} key={source.href + source.title}>{source.title} ↗</a>)}</div></> : <p>Choose a prompt or write your own question. The answer will link to the work behind it.</p>}</div>
    </div>
  </div></section>;
}
