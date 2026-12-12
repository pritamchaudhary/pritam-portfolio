export const notes = [
  {
    slug: "safe-repeatable-imports",
    number: "01",
    topic: "SYSTEMS / DATA",
    title: "Make every import safe to run twice.",
    description: "A practical look at change detection, dry runs, locks, and transactions in repeatable data jobs.",
    readingTime: "4 MIN READ",
    intro: "An importer is easy to write when it runs once. The harder question is what happens on the tenth run, after a partial failure, while another run is already in progress.",
    context: "While building SkillUp, I needed a reliable way to bring a skills framework into a live learning platform. The goal was to make repeated imports predictable: unchanged data should do no work, invalid data should not leave half an update, and concurrent runs should not step on each other.",
    sections: [
      { heading: "Start with a desired state", body: "Treat the source as the desired version and the database as the current version. Give every record a stable key. Compare only meaningful fields, then classify each item as new, changed, or unchanged. That makes a repeat run converge instead of duplicating records." },
      { heading: "Make the dry run useful", body: "A dry run should use the same parsing and validation path as an apply run. It reports planned inserts, updates, and validation failures without writing anything. This lets reviewers catch a bad source file before it changes a live system." },
      { heading: "Guard the write boundary", body: "Before applying a batch, acquire a database advisory lock so only one importer owns that job. Then perform the update inside a transaction. If validation or a write fails, roll back the whole batch; the next run can start from a known state." },
      { heading: "Test the awkward cases", body: "The most valuable checks are repeat runs, invalid rows in the middle of a batch, two imports starting together, and a process stopping before commit. A good importer is defined by how it behaves in those cases, not only by a successful first run." },
    ],
    takeaway: "Idempotence turns a risky maintenance script into a routine operation. It also gives the team a clear answer to the question: ‘Can we safely run this again?’",
    note: "This is a simplified engineering pattern inspired by my work on SkillUp. It contains no internal source code or production data.",
  },
  {
    slug: "ai-memory-needs-forgetting",
    number: "02",
    topic: "AI / KNOWLEDGE SYSTEMS",
    title: "AI memory needs a forgetting strategy.",
    description: "Reusing retrieved facts is useful only when the evidence behind them can be checked and refreshed.",
    readingTime: "4 MIN READ",
    intro: "A knowledge system that remembers answers can save repeated retrieval and model calls. It can also become confidently wrong when the documents it remembers have changed.",
    context: "In Memora, I worked on an MCP-based layer that connects enterprise copilots to internal knowledge. The interesting problem was not just finding a fact once. It was deciding when a stored fact was still safe to reuse.",
    sections: [
      { heading: "Store evidence with the fact", body: "A reusable fact should keep the source location and the evidence that supported it. Without provenance, a later system cannot explain the answer or decide which source changes should invalidate it." },
      { heading: "Check memory before retrieval", body: "For a new query, look for stored knowledge that matches the need and still has current evidence. Reuse can reduce redundant searches and model calls, but the reuse check must be more than a text similarity score." },
      { heading: "Treat change as a first-class event", body: "When a source document changes, mark facts derived from that source as stale. Refresh only the affected facts and evidence. This is cheaper and easier to reason about than rebuilding every stored answer on every source update." },
      { heading: "Make uncertainty visible", body: "If a source is unavailable or its version cannot be checked, the system should treat the stored answer cautiously. A fast answer with unknown freshness is a different product promise from a verified answer." },
    ],
    takeaway: "Memory is useful when it can also forget. Provenance and invalidation are what turn a cache of answers into a trustworthy knowledge layer.",
    note: "This is a high-level discussion inspired by my work on Memora. It does not include internal documents, prompts, or proprietary implementation details.",
  },
];

export function getNote(slug) {
  return notes.find((note) => note.slug === slug);
}
