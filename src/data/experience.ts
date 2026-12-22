export type ExperienceItem = {
  company: string;
  role: string;
  dates: string;
  summary: string;
  tech: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Paruah Systems",
    role: "Founder & Software Engineer",
    dates: "Apr 2025 – Present",
    summary:
      "Build management platforms and client websites for schools, healthcare providers and small businesses.",
    tech: ["React", "Next.js", "Node.js", "MongoDB", "Python"],
  },
  {
    company: "Mercor",
    role: "Software Engineer (Contract)",
    dates: "Sep 2026 – Present",
    summary:
      "Build and debug programming tasks for AI coding agents on open-source codebases, run in Docker-based environments. Compare model solutions on correctness and code quality.",
    tech: [
      "AI evaluation",
      "Python",
      "C/C++",
      "JavaScript",
      "TypeScript",
      "Docker",
      "Git",
      "Databases",
    ],
  },
  {
    company: "Puggle IT",
    role: "Software Engineer",
    dates: "Mar 2025 – Apr 2026",
    summary: "Built management platforms and reviewed code across the team.",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    company: "Fenus B.V.",
    role: "Full-Stack Developer",
    dates: "Aug 2023 – May 2024",
    summary:
      "Built features for a fintech and crypto platform. Improved how the app loaded data from Firebase, cutting database reads by about 80%.",
    tech: ["React", "TypeScript", "Firebase"],
  },
];
