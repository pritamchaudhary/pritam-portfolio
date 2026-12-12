"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function Reveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (reduced || !ref.current) return;
    const element = ref.current;
    if (element.getBoundingClientRect().top <= window.innerHeight * 0.9) return;
    setVisible(false);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: "0px 0px -10% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);
  return <motion.div ref={ref} className={className} initial={false} animate={{ y: visible ? 0 : 20 }} transition={{ duration: reduced ? 0 : 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
