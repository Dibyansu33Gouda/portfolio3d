export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  stack: string[];
  summary: string;
  detail: string;
  link?: string;
};

// Replace with your real projects. Keep `stack` short (3-5 tags) —
// it renders as mono-font chips on the card.
export const projects: Project[] = [
  {
    slug: "fifa-2026-performance",
    title: "FIFA World Cup 2026 Player Performance Analysis",
    year: "2026",
    role: "Solo — data cleaning, EDA, analysis",
    stack: ["Python", "pandas", "NumPy", "Matplotlib"],
    summary:
      "Cleaned and analyzed player and team performance data across two notebooks, surfacing form trends ahead of the tournament.",
    detail:
      "Built a two-notebook pipeline covering data cleaning, imputation, and exploratory analysis on real player statistics. Handled datetime parsing edge cases, chained-assignment bugs, and cross-notebook data integrity checks.",
    link: "https://github.com/Dibyansu33Gouda",
  },
  {
    slug: "pandas-numpy-practice",
    title: "Pandas & NumPy Practice Series",
    year: "2025–2026",
    role: "Solo — self-directed learning",
    stack: ["Python", "pandas", "NumPy", "Jupyter"],
    summary:
      "A structured practice repo covering groupby mechanics, named aggregation, weighted averages, and deduplication patterns through e-commerce and hospital scenarios.",
    detail:
      "Built as a deliberate skill-building series, separating clean deliverable notebooks from personal mistake-log versions to track growth honestly.",
    link: "https://github.com/Dibyansu33Gouda",
  },
  {
    slug: "numpy-reference",
    title: "Interactive NumPy Reference",
    year: "2025",
    role: "Solo — documentation + interactive build",
    stack: ["NumPy", "HTML/CSS/JS"],
    summary:
      "A standalone interactive HTML reference covering intermediate-to-advanced NumPy, built to close gaps in existing study material.",
    detail:
      "Includes gap-fill sections so the reference doubles as active recall practice rather than passive documentation.",
  },
];
