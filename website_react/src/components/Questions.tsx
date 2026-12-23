import { questionId, questions } from "../content";
import styles from "./Questions.module.css";

export default function Questions() {
  return (
    <section className="section" aria-labelledby="questions-title">
      <div className="container ledger-grid">
        <div className="ledger-grid__head">
          <h2 id="questions-title">
            I will use various math and modeling scenarios to answer the following questions:
          </h2>
        </div>
        {/* Numbered because the stories refer back to questions by number */}
        <ol className={styles.list}>
          {questions.map(({ text, action }, i) => {
            const n = i + 1;
            return (
              <li key={n} id={questionId(n)} className={styles.item}>
                <span className={styles.number} aria-hidden="true">
                  {n}
                </span>
                <div>
                  <span>{text}</span>
                  {action && (
                    <a className={`button ${styles.action}`} href={action.href}>
                      {action.label}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
