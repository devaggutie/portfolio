import ThemeToggle from "@/components/ThemeToggle";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.name}>Portfolio</span>
        <ThemeToggle />
      </header>
      <main className={styles.main}>
        <span className="eyebrow">Design system preview</span>
        <h1>Typography at display scale</h1>
        <p className="measure">
          Helvetica Neue at body size for readability, weight 800 with tight
          tracking for headings, and a terracotta bar as the signature detail
          under every h1. The bar animates in on load — and renders statically
          when reduced motion is enabled.
        </p>

        <h2>Heading two sets the section rhythm</h2>
        <p className="measure">
          Body text sits at a 65-character measure for comfortable reading. On
          larger screens it steps up to 18px; mobile stays at 16px.
        </p>

        <h3>Heading three carries subsections</h3>
        <p className="measure">
          Muted text uses the stone token, which clears WCAG AA in both themes.
          <a className={styles.inlineLink} href="#sample">
            {" "}
            This is an accent link.
          </a>
        </p>
      </main>
    </div>
  );
}
