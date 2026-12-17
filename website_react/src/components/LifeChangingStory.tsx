import { lifeChangingStory as story } from "../content";
import styles from "./LifeChangingStory.module.css";

/** Set in blue ink, as in the design document. */
export default function LifeChangingStory() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="life-changing-title">
      <div className="container">
        <article className={styles.story}>
          <h2 id="life-changing-title">{story.title}</h2>
          <p className={styles.intro}>{story.intro}</p>
          <div className={styles.columns}>
            <div>
              <h3>{story.mathSaidHeading}</h3>
              <ul>
                {story.mathSaid.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{story.happenedHeading}</h3>
              <ol>
                {story.happened.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ol>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
