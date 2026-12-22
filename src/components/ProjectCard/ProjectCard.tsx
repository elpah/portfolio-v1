import React from "react";
import styles from "./project-card.module.scss";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

type ProjectCardProps = {
  projectName: string;
  projectDetails: string;
  projectSrc: string;
  liveLink?: string;
  githubLink?: string;
  toolsUsed: { tool_img?: string; tool_name: string }[];
  index?: number;
};

export default function ProjectCard({
  projectName,
  projectDetails,
  projectSrc,
  liveLink,
  toolsUsed,
  githubLink,
  index = 0,
}: ProjectCardProps) {
  const isReversed = index % 2 === 1;

  return (
    <article
      className={`${styles.wrapper} ${isReversed ? styles.reversed : ""}`}
    >
      <div className={styles.image_container}>
        <img
          className={styles.project_image}
          src={`/images/project-images/${projectSrc}`}
          alt={projectName}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.header}>{projectName}</h3>
        <div className={styles.about_project}>
          <p className={styles.about_project_text}>{projectDetails}</p>
        </div>
        {toolsUsed.length > 0 && (
          <p className={styles.tools_used}>
            {toolsUsed.map((tool) => tool.tool_name).join("  ·  ")}
          </p>
        )}
        <div className={styles.redirect_container}>
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.icon_link}
              aria-label="View source on GitHub"
              onClick={(e) => e.stopPropagation()}
            >
              <FaGithub aria-hidden="true" />
            </a>
          )}
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.icon_link}
              aria-label="Open live site"
              onClick={(e) => e.stopPropagation()}
            >
              <FaExternalLinkAlt aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
