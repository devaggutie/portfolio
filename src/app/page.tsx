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
        <h1>Design tokens preview</h1>
        <p>
          Earth-tone palette with light and dark themes. Use the toggle in the
          header — your choice persists across reloads with no flash on load.
        </p>
        <div className={styles.swatches}>
          <div className={styles.swatch}>
            <span
              className={styles.chip}
              style={{ background: "var(--accent)" }}
            />
            <span>accent</span>
          </div>
          <div className={styles.swatch}>
            <span
              className={styles.chip}
              style={{ background: "var(--moss)" }}
            />
            <span>moss</span>
          </div>
          <div className={styles.swatch}>
            <span
              className={styles.chip}
              style={{ background: "var(--surface)" }}
            />
            <span>surface</span>
          </div>
          <div className={styles.swatch}>
            <span className={styles.chip} style={{ background: "var(--muted)" }} />
            <span>muted</span>
          </div>
        </div>
        <p className={styles.sample}>
          Muted text sample — <a href="#example">a link with accent color</a> for
          contrast checking.
        </p>
      </main>
    </div>
  );
}
