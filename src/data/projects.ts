export type ProjectTool = {
  tool_img?: string;
  tool_name: string;
};

export type Project = {
  category: "web" | "c";
  projectName: string;
  projectDetails: string;
  toolsUsed: ProjectTool[];
  projectSrc: string;
  liveLink?: string;
  githubLink?: string;
};

export const projects: Project[] = [
  {
    category: "web",
    projectName: "ZaurAutos",
    projectDetails:
      "A multilingual car listing platform for a dealership, with filtering by price, make and model, and an admin panel for managing listings. Started as a MERN app, then migrated to a Next.js monorepo (Turborepo, pnpm) so it could run on Vercel.",
    toolsUsed: [
      { tool_img: "/images/skills_png/next.svg", tool_name: "Next.js" },
      { tool_img: "/images/skills_png/typescript.svg", tool_name: "TypeScript" },
      { tool_img: "/images/skills_png/nodejs.svg", tool_name: "Node.js" },
      { tool_img: "/images/skills_png/mongodb.svg", tool_name: "MongoDB" },
      { tool_img: "/images/skills_png/firebase.svg", tool_name: "Firebase" },
    ],
    projectSrc: "zaurautos.webp",
    liveLink: "https://www.zaurautos.com/",
    githubLink: "https://github.com/elpah/autosnl",
  },
  {
    category: "web",
    projectName: "Kin and Compass Travel & Tour",
    projectDetails:
      "A travel and tour website built as a Next.js monorepo, with an admin portal for managing the store and the entire site, and a contact form connected to Zoho Mail.",
    toolsUsed: [
      { tool_name: "Next.js" },
      { tool_name: "TypeScript" },
      { tool_name: "MongoDB" },
      { tool_name: "Monorepo" },
      { tool_name: "Zoho Mail" },
    ],
    projectSrc: "kin-and-compass.webp",
    liveLink: "https://www.kinandcompasstravels.com/",
    githubLink: "https://github.com/elpah/kin-and-compass",
  },
  {
    category: "web",
    projectName: "TDGs Logistics",
    projectDetails:
      "A logistics company website presenting shipping services, plus a professional email setup with Zoho Mail.",
    toolsUsed: [
      { tool_name: "Next.js" },
      { tool_name: "TypeScript" },
      { tool_name: "Tailwind" },
      { tool_name: "Zoho Mail" },
    ],
    projectSrc: "tdgs-logistics.webp",
    liveLink: "https://tdgslogistics.com",
    githubLink: "https://github.com/elpah/tdg-logistics",
  },
  {
    category: "web",
    projectName: "ICGC Living Word Temple",
    projectDetails:
      "A church community website for a congregation in Winneba, Ghana, sharing services and updates, with YouTube integration for the church's latest videos and livestreams, plus a professional email setup with Zoho Mail.",
    toolsUsed: [
      { tool_name: "Next.js" },
      { tool_name: "TypeScript" },
      { tool_name: "Tailwind" },
      { tool_name: "YouTube Data API" },
      { tool_name: "Zoho Mail" },
    ],
    projectSrc: "icgc-living-word-temple.webp",
    liveLink: "https://icgclivingwordtemple.com",
    githubLink: "https://github.com/elpah/icgclwt",
  },
  {
    category: "web",
    projectName: "Elpahtronics",
    projectDetails:
      "An e-commerce website demonstrating the shopping process, including user registration, login authentication, payments via PayPal or Visa, order tracking, and email confirmations.",
    toolsUsed: [
      { tool_img: "/images/skills_png/react.svg", tool_name: "React" },
      { tool_img: "/images/skills_png/typescript.svg", tool_name: "TypeScript" },
      { tool_img: "/images/skills_png/firebase.svg", tool_name: "Firebase" },
      { tool_img: "/images/skills_png/mongodb.svg", tool_name: "MongoDB" },
      { tool_img: "/images/skills_png/express.svg", tool_name: "Express" },
      { tool_img: "/images/skills_png/nodejs.svg", tool_name: "Node.js" },
    ],
    projectSrc: "elpatronics.webp",
    liveLink: "https://elpahtronics.vercel.app/",
    githubLink: "https://github.com/elpah/Elpahtronics",
  },
  {
    category: "c",
    projectName: "So Long",
    projectDetails:
      "A 2D game built in C programming language using MiniLibX. A player navigates a custom map, collect items, and reaches the goal (exit). This project focuses on core game dev concepts like map parsing, sprite rendering, and interactive controls.",
    toolsUsed: [
      { tool_img: "/images/skills_png/c.svg", tool_name: "C Programming" },
      { tool_name: "Minilibx" },
    ],
    projectSrc: "so_long.webp",
    githubLink: "https://github.com/elpah/so_long",
  },
];
