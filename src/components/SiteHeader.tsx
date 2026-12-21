import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.name}>
        Agustin Gutierrez
      </Link>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/#work" className={styles.navLink}>
          Work
        </Link>
        <Link href="/#about" className={styles.navLink}>
          About
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
