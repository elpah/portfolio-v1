import Image from "next/image";
import styles from "./homepage.module.scss";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Homepage = () => {
  return (
    <section
      className={`${styles.main_container} hero-enter`}
      id="homepage"
    >
      <div className={styles.image_container}>
        <Image
          className={styles.image}
          src="/images/portrait/portrait-straight-600.webp"
          alt="Portrait of El-Pachris Obeng"
          width={600}
          height={600}
          sizes="(max-width: 768px) 200px, 300px"
          priority
        />
      </div>
      <div className={styles.intro_container}>
        <h1 className={styles.intro_name}>El-Pachris Obeng</h1>
        <p className={styles.role}>Software Engineer</p>

        <p className={styles.intro_sentence}>
          I build web apps and management platforms with React, Next.js,
          TypeScript and Node.js.
        </p>
        <p className={styles.skills_line}>
          React · Next.js · TypeScript · Node.js · MongoDB · C/C++ · Python
        </p>
        <p className={styles.availability}>
          Open to remote work · Open Work Permit (Canada)
        </p>
        <div className={styles.actions_container}>
          <a className={styles.projects_button} href="#projects">
            View projects
          </a>
          <a
            href="https://github.com/elpah"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.icon_link}
            aria-label="GitHub"
          >
            <FaGithub aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/elpachris/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.icon_link}
            aria-label="LinkedIn"
          >
            <FaLinkedin aria-hidden="true" />
          </a>
          <a
            href="mailto:obengelpachris@gmail.com"
            className={styles.icon_link}
            aria-label="Email"
          >
            <FaEnvelope aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Homepage;
