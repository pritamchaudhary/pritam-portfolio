"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import CommandPalette from "./CommandPalette";
import Reveal from "./Reveal";
import Arrow from "./Arrow";

const github = "https://github.com/pritamchaudhary";
const linkedin = "https://www.linkedin.com/in/pritamchaudhary/";
const email = "pritamchaudhary901@gmail.com";

function Nav({ onOpenCommand }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a href="#top" className="brand"><strong>P<span>.</span></strong><small>PRITAM<br/>KUMAR</small></a><nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">{[["Work", "#work"], ["Experience", "#experience"], ["About", "#about"], ["Notes", "#notes"], ["Contact", "#contact"]].map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}</nav><div className="header-actions"><button className="command-trigger" type="button" onClick={onOpenCommand} aria-label="Open navigation palette">QUICK NAV <kbd>⌘ K</kbd></button><a className="nav-contact" href={`mailto:${email}`}>LET&apos;S TALK <Arrow /></a></div><button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "CLOSE ×" : "MENU +"}</button></header>;
}

function Contact() {
  const [copied, setCopied] = useState(false);
  useEffect(() => { if (copied) { const t = setTimeout(() => setCopied(false), 2500); return () => clearTimeout(t); } }, [copied]);
  async function copy() { try { await navigator.clipboard.writeText(email); setCopied(true); } catch { window.location.href = `mailto:${email}`; } }
  return <footer id="contact" className="contact-section"><div className="container"><Reveal><p className="eyebrow"><i/>05 / WHAT&apos;S NEXT?</p><div className="contact-main"><div><h2>Let&apos;s make<br/><em>something</em><br/>matter<span>.</span></h2><p>Have an ambitious idea or a hard problem? I&apos;d love to hear about it.</p></div><a className="contact-orb" href={`mailto:${email}`} aria-label="Let's connect by email"><span>LET&apos;S<br/>CONNECT</span><Arrow /></a></div></Reveal><div className="contact-email"><a href={`mailto:${email}`}>{email}</a><button type="button" onClick={copy} aria-label="Copy email address">{copied ? "COPIED ✓" : "COPY ↗"}</button></div><div className="footer-bottom"><a href="#top" className="footer-logo">PK<span>.</span></a><span>© {new Date().getFullYear()} PRITAM KUMAR</span><div><a href={github} target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a href={linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><a href="#top">BACK TO TOP ↑</a></div></div></div></footer>;
}

export default function HomeChrome({ children }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <><a className="skip-link" href="#work">Skip to content</a>{!reduced && <motion.div className="scroll-progress" style={{ scaleX }}/>}<Nav onOpenCommand={() => setPaletteOpen(true)}/><main>{children}</main><Contact/><CommandPalette open={paletteOpen} onOpen={() => setPaletteOpen(true)} onClose={() => setPaletteOpen(false)}/></>;
}
