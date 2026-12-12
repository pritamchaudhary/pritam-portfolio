import { projects } from "./data/projects";
import { notes } from "./data/notes";
import { siteUrl } from "./data/site";

export default function sitemap() {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map(({ slug }) => ({ url: `${siteUrl}/projects/${slug}`, changeFrequency: "yearly", priority: 0.8 })),
    ...notes.map(({ slug }) => ({ url: `${siteUrl}/notes/${slug}`, changeFrequency: "yearly", priority: 0.6 })),
  ];
}
