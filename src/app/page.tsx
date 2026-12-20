import Image from "next/image";
import Reveal from "@/components/Reveal";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <Reveal>
          <span className="eyebrow">Front-end developer</span>
          <h1>Building accessible, considered web experiences</h1>
          <p className="measure">
            Placeholder intro — real headline lands in the content pass. The
            shell above and below this page is live: theme toggle, skip link,
            keyboard nav, and the motion system are all working.
          </p>
        </Reveal>
      </section>

      <section id="work" className={styles.section} aria-labelledby="work-heading">
        <Reveal>
          <span className="eyebrow">Selected work</span>
          <h2 id="work-heading">Case studies coming soon</h2>
          <p className="measure">
            Three projects will live here as full case studies — problem,
            design decisions, engineering decisions, results.
          </p>
        </Reveal>

        <Reveal className={styles.grid}>
          {[1, 2, 3].map((n) => (
            <a key={n} href="#work" className={`${styles.card} hover-lift`}>
              <div className={styles.cardMedia}>
                <Image
                  className="hover-grow"
                  src="/window.svg"
                  alt=""
                  width={56}
                  height={56}
                  unoptimized
                />
              </div>
              <h3>Project {n}</h3>
              <p>Placeholder card — replaced by real case studies.</p>
              <span className={`${styles.arrow} hover-nudge`} aria-hidden="true">
                →
              </span>
            </a>
          ))}
        </Reveal>
      </section>

      <section
        id="about"
        className={styles.section}
        aria-labelledby="about-heading"
      >
        <Reveal>
          <span className="eyebrow">About</span>
          <h2 id="about-heading">Short bio placeholder</h2>
          <p className="measure">
            A few sentences about background and what comes next. Education and
            experience details stay consistent with the resume.
          </p>
        </Reveal>
      </section>
    </>
  );
}
