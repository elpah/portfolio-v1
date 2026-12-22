import styles from "./experience.module.scss";
import { experience } from "@/data/experience";
import Reveal from "@/components/Reveal/Reveal";

export default function Experiencepage() {
  return (
    <section className={styles.main_container} id="experience">
      <Reveal as="h2" className={styles.section_heading}>
        Experience
      </Reveal>
      <ul className={styles.list}>
        {experience.map((item, index) => (
          <Reveal
            as="li"
            key={`${item.company}-${item.dates}`}
            className={styles.item}
            delay={index * 70}
          >
            <div className={styles.marker} aria-hidden="true" />
            <div className={styles.entry}>
              <p className={styles.company}>{item.company}</p>
              <p className={styles.role}>{item.role}</p>
              <p className={styles.dates}>{item.dates}</p>
              <p className={styles.summary}>{item.summary}</p>
              <p className={styles.tech}>{item.tech.join(" · ")}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
