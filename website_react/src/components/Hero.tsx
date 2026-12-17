import { disclaimers, site } from "../content";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={`cover ${styles.hero}`} id="top" aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <h1 id="hero-title" className={styles.title}>
            {site.title}
          </h1>
          <p className={styles.tagline}>{site.tagline}</p>
        </div>

        <div className={styles.exchange}>
          <p className={styles.seen}>If you have seen this disclaimer:</p>
          <ul className={styles.disclaimers}>
            {disclaimers.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className={styles.rightPlace}>You have come to the right place.</p>
        </div>
      </div>
    </section>
  );
}
