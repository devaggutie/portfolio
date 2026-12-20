import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.name}>Portfolio</span>
        <ThemeToggle />
      </header>
      <main className={styles.main}>
        <Reveal>
          <span className="eyebrow">Design system preview</span>
          <h1>Motion with restraint</h1>
          <p className="measure">
            Every transition moves{" "}
            <strong>transform or opacity only</strong>, at 200ms ease-out. Hover
            states mirror keyboard focus exactly, and the entire system switches
            off under{" "}
            <code className={styles.code}>prefers-reduced-motion</code> while
            color changes remain.
          </p>
        </Reveal>

        <Reveal className={styles.grid}>
          <a href="#card" className={`${styles.card} hover-lift`}>
            <div className={styles.cardMedia}>
              <Image
                className="hover-grow"
                src="/next.svg"
                alt=""
                width={64}
                height={64}
                unoptimized
              />
            </div>
            <h3>Card lift + image grow</h3>
            <p>Hover or focus this card: it rises 4px, the image scales 1.02.</p>
            <span className={`${styles.arrow} hover-nudge`} aria-hidden="true">
              →
            </span>
          </a>

          <div className={styles.card}>
            <h3>Underline grow</h3>
            <p>
              <a href="#link" className="link-underline">
                This link
            </a>{" "}
              draws its underline from the left on hover and on focus.
            </p>
            <button type="button" className={styles.button}>
              Color-deepen button
            </button>
          </div>
        </Reveal>

        <Reveal>
          <p className="measure">
            Sections above reveal with a fade and an 8px rise as they enter the
            viewport — but they are fully visible without JavaScript, and
            statically visible when motion is reduced.
          </p>
        </Reveal>
      </main>
    </div>
  );
}
