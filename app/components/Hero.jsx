"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Reveal from "./Reveal";
import Arrow from "./Arrow";

export default function Hero() {
  const ref = useRef(null); const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(useSpring(scrollYProgress, { stiffness: 100, damping: 30 }), [0, 1], [0, 100]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(pointerX, { stiffness: 90, damping: 18 });
  const rotateX = useSpring(pointerY, { stiffness: 90, damping: 18 });
  function moveArt(event) {
    if (reduced || event.pointerType !== "mouse" || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 12);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -12);
  }
  function resetArt() { pointerX.set(0); pointerY.set(0); }
  return <section className="hero" id="top" ref={ref} onPointerMove={moveArt} onPointerLeave={resetArt}><div className="hero-grid" aria-hidden="true"/><div className="hero-content"><Reveal className="hero-eyebrow"><span className="status-dot"/> SOFTWARE ENGINEER <b>/</b> GURUGRAM, INDIA</Reveal><Reveal delay={0.07}><h1>Ideas into<br/><span>impact.</span><i>✳</i></h1></Reveal><Reveal className="hero-description" delay={0.16}><p>I build full stack products, data systems, and AI experiences that make complex things feel simple.</p><div className="hero-actions"><a className="button-lime" href="#work">EXPLORE MY WORK <Arrow /></a><a className="resume-link" href="/pritam-resume.pdf" target="_blank" rel="noopener noreferrer">VIEW RESUME <Arrow /></a></div></Reveal></div><motion.div className="hero-art" style={reduced ? {} : { y, rotateX, rotateY, transformPerspective: 1100 }} aria-hidden="true"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="disc"><div className="disc-shine"/><span>P<i>.</i></span></div><div className="art-label top-label">BUILD / THINK / SHIP</div><div className="art-label bottom-label">001 — ∞</div><div className="art-star">✳</div></motion.div><div className="hero-footer"><span>SCROLL TO DISCOVER</span><i/><span>SELECTED WORK / 2024—26</span></div></section>;
}
