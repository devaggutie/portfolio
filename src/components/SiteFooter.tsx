import styles from "./SiteFooter.module.css";

const email = "devaggutie@gmail.com";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <a href={`mailto:${email}`} className={styles.link}>
          {email}
        </a>
        <nav className={styles.links} aria-label="Footer">
          <a
            href="https://github.com/devaggutie"
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
