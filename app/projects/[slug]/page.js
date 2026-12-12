import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/app/data/projects";
import ProjectTour from "@/app/components/ProjectTour";
import styles from "./project.module.css";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Pritam Kumar`,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: `${project.name} — Pritam Kumar`, description: project.description, images: [project.image] },
    twitter: { card: "summary_large_image", title: `${project.name} — Pritam Kumar`, description: project.description, images: [project.image] },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return <main className={styles.page}>
    <header className={styles.header}>
      <Link href="/#work" className={styles.back}>← <span>BACK TO WORK</span></Link>
      <Link href="/" className={styles.logo}>P<span>.</span></Link>
      <span className={styles.headerIndex}>CASE STUDY / {project.id}</span>
    </header>

    <section className={styles.intro}>
      <div className={styles.kicker}><span className={styles.dot}/>{project.category.toUpperCase()} <span>/</span> {project.id} OF 03</div>
      <h1>{project.name}<span>.</span></h1>
      <div className={styles.introBottom}><p>{project.lead}</p><div>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
      <div className={styles.role}><span>MY ROLE</span><strong>{project.role}</strong></div>
    </section>

    <div className={`${styles.showcase} ${styles[project.tone]}`}>
      <div className={styles.browser}>
        <div className={styles.chrome}><i/><i/><i/><span>{project.slug}.app</span></div>
        <Image src={project.image} alt={project.imageAlt || `${project.name} website screenshot`} width={1400} height={820} priority sizes="(max-width: 800px) 90vw, 75vw"/>
      </div>
      <div className={styles.showcaseNumber}>{project.id}</div>
      {project.imageAlt && <span className={styles.illustrationNote}>INTERFACE ILLUSTRATION · PROJECT WORKFLOW</span>}
    </div>

    <section className={styles.story}>
      <div className={styles.storyLabel}>THE STORY <span>↘</span></div>
      <div className={styles.storyContent}>
        <div className={styles.storyBlock}><span>01 / THE CHALLENGE</span><h2>The problem worth solving.</h2><p>{project.challenge}</p></div>
        <div className={styles.storyBlock}><span>02 / THE APPROACH</span><h2>From idea to working product.</h2><p>{project.solution}</p></div>
      </div>
    </section>

    <section className={styles.highlights}>
      <div className={styles.wide}><span className={styles.sectionIndex}>03 / KEY DETAILS</span><h2>What went into it<span>.</span></h2><div className={styles.highlightGrid}>{project.highlights.map((item, i) => <article key={item.label}><span>0{i + 1}</span><h3>{item.label}</h3><p>{item.text}</p></article>)}</div></div>
    </section>

    <section className={styles.decisions}><div className={styles.wide}>
      <span className={styles.sectionIndex}>ENGINEERING NOTES</span><h2>Choices behind the build.</h2>
      <div className={styles.decisionGrid}>
        <article><span>THE DECISION</span><h3>Structure the problem</h3><p>{project.decision}</p></article>
        <article><span>THE TRADEOFF</span><h3>What I would improve</h3><p>{project.tradeoff}</p></article>
        <article><span>THE NEXT ITERATION</span><h3>Where it goes next</h3><p>{project.nextStep}</p></article>
      </div>
    </div></section>

    <ProjectTour project={project}/>

    <section className={styles.architecture}><div className={styles.wide}><span className={styles.sectionIndex}>04 / SYSTEM MAP</span><h2>How the pieces connect.</h2><div className={styles.flow}>{project.architecture.map((part, i) => <div key={part}><span>0{i + 1}</span><strong>{part}</strong>{i < project.architecture.length - 1 && <b aria-hidden="true">→</b>}</div>)}</div></div></section>

    <section className={styles.links}><div className={styles.wide}><span className={styles.sectionIndex}>EXPLORE THE PROJECT</span><div><a href={project.code} target="_blank" rel="noopener noreferrer">VIEW SOURCE <span>↗</span></a>{project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">VISIT LIVE SITE <span>↗</span></a>}{project.secondaryLive && <a href={project.secondaryLive.url} target="_blank" rel="noopener noreferrer">{project.secondaryLive.label.toUpperCase()} <span>↗</span></a>}</div>{project.slug === "real-estate" ? <p className={styles.deploymentNote}>The hosted property images are currently unavailable, so the interface tour above is the reliable preview.</p> : project.live && <p className={styles.deploymentNote}>Live deployments are hosted externally and may need a moment to wake. The interface tour above is always available.</p>}</div></section>

    <footer className={styles.footer}><Link href={`/projects/${next.slug}`} className={styles.next}><span>UP NEXT / {next.id}</span><strong>{next.name}<i>↗</i></strong></Link><div><Link href="/#work">ALL WORK ↑</Link><span>© {new Date().getFullYear()} PRITAM KUMAR</span></div></footer>
  </main>;
}
