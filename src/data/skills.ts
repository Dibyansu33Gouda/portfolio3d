export type SkillGroup = {
  tier: string; // real sequence: proficiency level, so numbering/ordering is justified
  label: string;
  skills: string[];
};

// Edit freely — tiers are ordered by actual proficiency, not decoration.
export const skillGroups: SkillGroup[] = [
  {
    tier: "01",
    label: "Daily driver",
    skills: ["Python", "pandas", "NumPy", "Git", "Jupyter"],
  },
  {
    tier: "02",
    label: "Comfortable",
    skills: ["Matplotlib", "SQL basics", "PowerShell", "Markdown docs"],
  },
  {
    tier: "03",
    label: "Learning now",
    skills: ["Excel", "Data visualization design", "Power BI fundamentals"],
  },
];
