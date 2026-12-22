export type SkillItem = {
  skillName: string;
  imageSrc: string;
};

export type SkillGroup = {
  title: string;
  skills: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { skillName: "React", imageSrc: "react.svg" },
      { skillName: "Next.js", imageSrc: "next.svg" },
      { skillName: "TypeScript", imageSrc: "typescript.svg" },
      { skillName: "JavaScript", imageSrc: "js.png" },
      { skillName: "Tailwind", imageSrc: "tailwind.svg" },
      { skillName: "Sass", imageSrc: "sass.svg" },
      { skillName: "TanStack Query", imageSrc: "tanstack-query.svg" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { skillName: "Node.js", imageSrc: "nodejs.svg" },
      { skillName: "Express", imageSrc: "express.svg" },
      { skillName: "Python", imageSrc: "python.svg" },
      { skillName: "MongoDB", imageSrc: "mongodb.svg" },
      { skillName: "MySQL", imageSrc: "sql.svg" },
      { skillName: "Firebase", imageSrc: "firebase.svg" },
    ],
  },
  {
    title: "Systems & tools",
    skills: [
      { skillName: "C", imageSrc: "c.svg" },
      { skillName: "C++", imageSrc: "cpp.svg" },
      { skillName: "Docker", imageSrc: "docker.svg" },
      { skillName: "Git", imageSrc: "git.svg" },
      { skillName: "Linux", imageSrc: "linux.svg" },
      { skillName: "Shell (Bash)", imageSrc: "bash.svg" },
    ],
  },
  {
    title: "AI",
    skills: [
      { skillName: "Claude", imageSrc: "claude.svg" },
      { skillName: "AI agents", imageSrc: "ai-agents.svg" },
      { skillName: "LLM evaluation", imageSrc: "llm-evaluation.svg" },
    ],
  },
];
