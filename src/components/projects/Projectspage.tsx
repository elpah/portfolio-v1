"use client";
import { useState } from "react";
import styles from "./projects.module.scss";
import ProjectCard from "@/components/ProjectCard/ProjectCard";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal/Reveal";

const INITIAL_COUNT = 3;

export default function Projectspage() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? projects
    : projects.slice(0, INITIAL_COUNT);
  const hasMore = projects.length > INITIAL_COUNT;

  return (
    <section className={styles.main_container} id="projects">
      <Reveal as="h2" className={styles.section_heading}>
        Projects
      </Reveal>
      <div className={styles.project_card_container}>
        {visibleProjects.map((project, index) => (
          <Reveal key={project.projectName} delay={(index % 3) * 70}>
            <ProjectCard
              projectName={project.projectName}
              projectDetails={project.projectDetails}
              projectSrc={project.projectSrc}
              githubLink={project.githubLink}
              liveLink={project.liveLink}
              toolsUsed={project.toolsUsed}
              index={index}
            />
          </Reveal>
        ))}
      </div>
      {hasMore && !showAll && (
        <button
          type="button"
          className={styles.show_more}
          onClick={() => setShowAll(true)}
        >
          Show more
        </button>
      )}
    </section>
  );
}
