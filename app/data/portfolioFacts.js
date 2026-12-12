export const portfolioFacts = [
  {
    title: "SkillUp at American Express",
    href: "/#experience",
    keywords: ["amex", "american express", "skillup", "learning", "mission", "reward", "certificate", "platform"],
    summary: "Pritam was the primary engineer on a three-person team that took an internal learning platform from prototype to production. He built learner and admin flows for missions, proof review, and rewards. The public architecture uses React and Vite, Express and Sequelize, PostgreSQL, and a Jenkins, Helm, and Kubernetes delivery pipeline.",
  },
  {
    title: "Memora at American Express",
    href: "/#systems",
    keywords: ["amex", "american express", "memora", "ai", "mcp", "retrieval", "knowledge", "fastapi", "pgvector"],
    summary: "Pritam built MCP-based integrations for an enterprise knowledge platform. The public architecture includes React interfaces, Python FastAPI services, source adapters, PostgreSQL with pgvector, and evidence, permission, and freshness checks before knowledge reuse. The portfolio does not publish private implementation details or measured impact claims.",
  },
  {
    title: "Data engineering at American Express",
    href: "/#experience",
    keywords: ["amex", "american express", "data", "bigquery", "airflow", "etl", "pipeline", "sql"],
    summary: "Pritam developed BigQuery ETL and ELT pipelines orchestrated with Apache Airflow DAGs to produce analytics-ready tables. His public work also discusses repeatable imports with validation, change detection, dry runs, locks, and transactions.",
  },
  {
    title: "Real Estate case study",
    href: "/projects/real-estate",
    keywords: ["full stack", "real estate", "estate", "property", "home", "search", "react", "vite", "cloudinary", "firebase"],
    summary: "Pritam Estate is a live full stack marketplace for searching, saving, posting, and contacting owners about homes. It uses React, Vite, Tailwind CSS, Express, MongoDB, Cloudinary image uploads, and Firebase Authentication for Google sign-in. Some older sample listings use clearly labeled illustrative images.",
  },
  {
    title: "Mediqo case study",
    href: "/projects/mediqo",
    keywords: ["full stack", "mediqo", "doctor", "healthcare", "booking", "mern", "mongodb", "cloudinary"],
    summary: "Mediqo is a full stack doctor discovery and appointment booking application with patient, doctor, and admin experiences. The stack includes React, Node.js, Express, MongoDB, JWT authentication, and Cloudinary.",
  },
  {
    title: "Feedback Platform case study",
    href: "/projects/feedback-platform",
    keywords: ["full stack", "feedback", "forms", "survey", "next", "csv", "dashboard"],
    summary: "The Feedback Platform lets admins create forms and share public response links. It has an authenticated dashboard and CSV export. The stack includes Next.js, Express, MongoDB, and JWT authentication.",
  },
  {
    title: "Engineering toolkit",
    href: "/#toolkit",
    keywords: ["tech stack", "stack", "technology", "technologies", "tools", "skills", "toolkit"],
    summary: "Pritam's public toolkit spans React, Next.js, Vite, TypeScript, Tailwind CSS, Sass, Framer Motion, Node.js, Express, Python, FastAPI, PostgreSQL, MongoDB, BigQuery, Airflow, Docker, Kubernetes, Helm, Jenkins, and testing tools. Individual project pages show which tools were used for each build.",
  },
];

export function relevantFacts(question) {
  const query = question.toLowerCase();
  const ranked = portfolioFacts.map((fact, index) => ({ fact, index, score: fact.keywords.reduce((score, word) => score + (query.includes(word) ? (word.includes(" ") ? 3 : 1) : 0), 0) }));
  ranked.sort((a, b) => b.score - a.score || a.index - b.index);
  return ranked.filter((entry) => entry.score > 0).slice(0, 3).map((entry) => entry.fact);
}
