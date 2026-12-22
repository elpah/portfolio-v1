import Link from "next/link";
import styles from "./footer.module.scss";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <div className={styles.footer_cover}>
      <footer className={styles.container}>
        <div className={styles.socials}>
          <Link href="https://github.com/elpah" target="_blank" aria-label="GitHub">
            <FaGithub className={styles.socials_image} />
          </Link>
          <Link href="https://www.linkedin.com/in/elpachris/" target="_blank" aria-label="LinkedIn">
            <FaLinkedin className={styles.socials_image} />
          </Link>
        </div>
        <div className={styles.name}>© {year} El-Pachris Obeng</div>
      </footer>
    </div>
  );
}
