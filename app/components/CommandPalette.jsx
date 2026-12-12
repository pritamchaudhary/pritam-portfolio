"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { projects } from "@/app/data/projects";

const actions = [
  { label: "Selected work", description: "Explore projects", href: "/#work", group: "Navigate", icon: "↗" },
  { label: "Ask about the work", description: "Source-linked portfolio guide", href: "/#ask", group: "Navigate", icon: "↗" },
  { label: "Experience", description: "American Express work", href: "/#experience", group: "Navigate", icon: "↗" },
  { label: "System explorer", description: "Explore architecture", href: "/#systems", group: "Navigate", icon: "↗" },
  { label: "Engineering lab", description: "Run the importer simulation", href: "/#lab", group: "Navigate", icon: "↗" },
  { label: "Field notes", description: "Read engineering notes", href: "/#notes", group: "Navigate", icon: "↗" },
  { label: "About", description: "Background and education", href: "/#about", group: "Navigate", icon: "↗" },
  { label: "Contact", description: "Get in touch", href: "/#contact", group: "Navigate", icon: "↗" },
  ...projects.map((project) => ({ label: project.name, description: project.category, href: `/projects/${project.slug}`, group: "Projects", icon: project.id })),
  { label: "Safe repeatable imports", description: "Data engineering note", href: "/notes/safe-repeatable-imports", group: "Notes", icon: "01" },
  { label: "AI memory and freshness", description: "Knowledge systems note", href: "/notes/ai-memory-needs-forgetting", group: "Notes", icon: "02" },
  { label: "Retrieval is not permission", description: "AI trust note", href: "/notes/retrieval-is-not-permission", group: "Notes", icon: "03" },
  { label: "Approvals are data integrity", description: "Product systems note", href: "/notes/approvals-are-data-integrity", group: "Notes", icon: "04" },
  { label: "Resume", description: "Open PDF", href: "/pritam-resume.pdf", group: "More", icon: "↗", external: true },
  { label: "GitHub", description: "See more code", href: "https://github.com/pritamchaudhary", group: "More", icon: "↗", external: true },
  { label: "Email Pritam", description: "Start a conversation", href: "mailto:pritamchaudhary901@gmail.com", group: "More", icon: "↗" },
];

export default function CommandPalette({ open, onClose, onOpen }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef(null);
  const dialog = useRef(null);
  const returnFocus = useRef(null);
  const router = useRouter();
  const results = useMemo(() => actions.filter((action) => `${action.label} ${action.description} ${action.group}`.toLowerCase().includes(query.trim().toLowerCase())), [query]);

  useEffect(() => {
    function shortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) onClose(); else onOpen();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [open, onClose, onOpen]);

  useEffect(() => {
    const modal = dialog.current;
    if (open) {
      returnFocus.current = document.activeElement;
      if (!modal.open) modal.showModal();
      input.current?.focus();
      document.body.style.overflow = "hidden";
    } else if (modal.open) {
      modal.close();
      returnFocus.current?.focus();
    }
    return () => {
      if (modal.open) modal.close();
      document.body.style.overflow = "";
      if (open) returnFocus.current?.focus();
    };
  }, [open]);

  function select(action) {
    onClose();
    if (action.external) window.open(action.href, "_blank", "noopener,noreferrer");
    else if (action.href.startsWith("mailto:")) window.location.assign(action.href);
    else router.push(action.href);
  }

  function keys(event) {
    if (event.key === "ArrowDown") { event.preventDefault(); setActive((index) => Math.min(index + 1, results.length - 1)); }
    if (event.key === "ArrowUp") { event.preventDefault(); setActive((index) => Math.max(index - 1, 0)); }
    if (event.key === "Enter" && results[active]) { event.preventDefault(); select(results[active]); }
  }

  return <dialog ref={dialog} className="palette" aria-label="Quick navigation" onCancel={(event) => { event.preventDefault(); onClose(); }} onKeyDown={keys} onClick={(event) => {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
  }}>
    <div className="palette-search"><span aria-hidden="true">⌕</span><input ref={input} value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); }} placeholder="Where would you like to go?" aria-label="Search navigation" aria-controls="palette-results" aria-activedescendant={results[active] ? `palette-option-${active}` : undefined}/><button type="button" onClick={onClose} aria-label="Close navigation">ESC</button></div>
    <div id="palette-results" className="palette-results" role="listbox" aria-label="Navigation results">{results.length ? results.map((action, index) => <button id={`palette-option-${index}`} type="button" role="option" aria-selected={index === active} className={index === active ? "palette-item active" : "palette-item"} key={action.label} onMouseEnter={() => setActive(index)} onClick={() => select(action)}><span className="palette-icon">{action.icon}</span><span><strong>{action.label}</strong><small>{action.description}</small></span><em>{action.group}</em></button>) : <p className="palette-empty">No matches. Try a project or section name.</p>}</div>
    <div className="palette-footer"><span>↑ ↓ TO NAVIGATE</span><span>ENTER TO SELECT</span></div>
  </dialog>;
}
