import { useEffect, useRef, useState } from "react";
import { fees, rmdStory as story } from "../content";
import styles from "./RmdStory.module.css";

/**
 * The RMD story, set as a worksheet on green ledger paper with corrections in
 * red pen. When the sheet scrolls into view, a red line is drawn through
 * Vanguard's figure (the page's one animation).
 */
export default function RmdStory() {
  const sheetRef = useRef<HTMLElement>(null);
  const [corrected, setCorrected] = useState(false);

  useEffect(() => {
    const el = sheetRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCorrected(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`section ${styles.section}`} aria-labelledby="rmd-title">
      <div className="container">
        <p className={styles.why}>
          <strong>Why do the math?</strong> {fees.whyDoTheMath}
        </p>
        <article
          ref={sheetRef}
          className={`${styles.sheet} ${corrected ? styles.corrected : ""}`}
        >
          <h2 id="rmd-title" className={styles.title}>
            {story.title}
          </h2>

          <ul className={styles.facts}>
            {story.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <dl className={styles.lines}>
            <dt>{story.vanguard.label}</dt>
            <dd>
              <s className={styles.struck}>
                <span className="visually-hidden">Crossed out: </span>
                {story.vanguard.amount}
              </s>
            </dd>

            <dt className={styles.correction}>
              {story.actual.label}
              <span className={styles.note}>{story.actual.note}</span>
            </dt>
            <dd className={styles.correction}>{story.actual.amount}</dd>

            <dt className={styles.total}>{story.penalty.label}</dt>
            <dd className={styles.total}>
              <span className={styles.doubleRule}>{story.penalty.amount}</span>
              <span className={styles.qualifier}>{story.penalty.qualifier}</span>
            </dd>
          </dl>
        </article>
      </div>
    </section>
  );
}
