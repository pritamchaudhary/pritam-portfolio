"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProjectTour({ project }) {
  const [active, setActive] = useState(0);
  const step = project.tour[active];

  return <section className="product-tour" aria-labelledby="tour-title">
    <div className="product-tour-inner">
      <div className="product-tour-head"><div><span>ACTUAL PRODUCT / INTERFACE TOUR</span><h2 id="tour-title">See the flow<span>.</span></h2></div><p>Captured screens from the project. Select a step to inspect the interface and the decision behind it.</p></div>
      <div className="product-tour-layout">
        <div className="product-tour-steps" aria-label="Product tour steps">{project.tour.map((item, index) => <button type="button" key={item.src} className={active === index ? "active" : ""} aria-pressed={active === index} onClick={() => setActive(index)}><span>0{index + 1}</span><strong>{item.title}</strong><span aria-hidden="true">↗</span></button>)}</div>
        <div className="product-tour-stage"><div className="product-tour-frame"><div className="product-tour-chrome"><i/><i/><i/><span>{project.slug}.app</span></div><Image key={step.src} src={step.src} alt={step.alt} width={1440} height={900} loading="eager" sizes="(max-width: 800px) 90vw, 62vw"/></div><div className="product-tour-caption" aria-live="polite"><span>STEP / 0{active + 1}</span><p>{step.detail}</p></div></div>
      </div>
    </div>
  </section>;
}
