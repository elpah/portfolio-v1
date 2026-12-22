import styles from "./about.module.scss";
import Skill from "@/components/Skill/Skill";
import { skillGroups } from "@/data/skills";
import Reveal from "@/components/Reveal/Reveal";

export default function Aboutpage() {
  return (
    <section className={styles.main_container} id="about">
      <Reveal as="h2" className={styles.section_heading}>
        About
      </Reveal>
      <Reveal as="section" className={styles.about_me} delay={70}>
        <div className={styles.about_layout}>
          <div className={styles.story}>
            <p className={styles.paragraph}>
              I&apos;m a software engineer with four years of experience
              building web applications and management platforms. My background
              combines a bachelor&apos;s degree in computer engineering from Kharkiv National
              University of Radio Electronics, systems programming at 42
              Wolfsburg, and full-stack JavaScript training at SALT in
              Amsterdam.
            </p>
            <p className={styles.paragraph}>
              I founded Paruah Systems, where I design and build management
              platforms and websites for schools, healthcare providers and
              small businesses, helping them move day-to-day operations off
              paper and spreadsheets.
            </p>
            <p className={styles.paragraph}>
              I work across the stack, from React and Next.js interfaces to
              Node.js backends, with a strong foundation in systems programming
              (C/C++) and Python. I focus on software that is reliable,
              maintainable and easy to use.
            </p>
          </div>
          <dl className={styles.quick_facts}>
            <div className={styles.fact}>
              <div className={styles.marker} aria-hidden="true" />
              <dt>Education</dt>
              <dd>BSc Computer Engineering, KhNURE (2022)</dd>
              <dd>42 Wolfsburg, Systems Programming (2024–2026)</dd>
              <dd>
                SALT, Amsterdam, Full-Stack JavaScript Developer (2023)
              </dd>
            </div>
            <div className={styles.fact}>
              <div className={styles.marker} aria-hidden="true" />
              <dt>Currently</dt>
              <dd>
                Founder, Paruah Systems · Software Engineer (Contract), Mercor
              </dd>
            </div>
            <div className={styles.fact}>
              <div className={styles.marker} aria-hidden="true" />
              <dt>Availability</dt>
              <dd>Open to remote work · Open Work Permit (Canada)</dd>
            </div>
          </dl>
        </div>
      </Reveal>

      <section className={styles.skills}>
        <Reveal as="h2" className={styles.section_heading}>
          Skills
        </Reveal>
        <div className={styles.skills_groups}>
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.title}
              className={styles.skill_group}
              delay={index * 70}
            >
              <h3 className={styles.skill_group_title}>{group.title}</h3>
              <div className={styles.skills_container}>
                {group.skills.map((skill) => (
                  <Skill
                    key={skill.skillName}
                    imageSrc={`/images/skills_png/${skill.imageSrc}`}
                    skillName={skill.skillName}
                  />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <img
          className={styles.skills_image}
          src="/images/skills.webp"
          alt="skills-image"
        />
      </section>
    </section>
  );
}
