import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote, notes } from "@/app/data/notes";
import styles from "./note.module.css";

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return {
    title: `${note.title} — Pritam Kumar`,
    description: note.description,
    alternates: { canonical: `/notes/${slug}` },
    openGraph: { title: `${note.title} — Pritam Kumar`, description: note.description },
    twitter: { card: "summary_large_image", title: `${note.title} — Pritam Kumar`, description: note.description },
  };
}

export default async function NotePage({ params }) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();
  const next = notes[(notes.findIndex((item) => item.slug === slug) + 1) % notes.length];

  return <main className={styles.page}>
    <header className={styles.header}><Link href="/#notes">← ALL NOTES</Link><Link href="/" className={styles.logo}>P<span>.</span></Link><span>ENGINEERING NOTE / {note.number}</span></header>
    <article>
      <div className={styles.intro}><div className={styles.eyebrow}><i/>{note.topic} <span>/</span> {note.readingTime}</div><h1>{note.title}</h1><p>{note.intro}</p></div>
      <div className={styles.articleGrid}><aside><div>WRITTEN BY</div><strong>Pritam Kumar</strong><span>Software Engineer</span><hr/><div>IN THIS NOTE</div>{note.sections.map((section, index) => <a key={section.heading} href={`#section-${index + 1}`}>0{index + 1} / {section.heading}</a>)}</aside><div className={styles.body}>
        <section className={styles.context}><span>CONTEXT</span><p>{note.context}</p></section>
        <div className={styles.flow} aria-label="Engineering flow">{note.flow.map((step, index) => <div key={step}><span>0{index + 1}</span><strong>{step}</strong></div>)}</div>
        {note.sections.map((section, index) => <section key={section.heading} id={`section-${index + 1}`} className={styles.section}><span>0{index + 1} / THE IDEA</span><h2>{section.heading}</h2><p>{section.body}</p></section>)}
        <div className={styles.takeaway}><span>THE TAKEAWAY</span><p>{note.takeaway}</p></div>
        <p className={styles.disclosure}>{note.note}</p>
      </div></div>
    </article>
    <footer className={styles.footer}><Link href={`/notes/${next.slug}`}><span>READ NEXT / {next.number}</span><strong>{next.title}<i>↗</i></strong></Link><div><Link href="/#notes">ALL NOTES ↑</Link><span>© {new Date().getFullYear()} PRITAM KUMAR</span></div></footer>
  </main>;
}
