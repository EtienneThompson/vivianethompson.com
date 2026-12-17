import { fees } from "../content";
import styles from "./Fees.module.css";

/** Laid out as a fee schedule: what you're asking, and what it costs. */
export default function Fees() {
  return (
    <section className="section" aria-labelledby="fees-title">
      <div className="container ledger-grid">
        <div className="ledger-grid__head">
          <h2 id="fees-title">{fees.heading}</h2>
          <p className={styles.quick}>{fees.quickAnswer}</p>
        </div>

        <div className={styles.schedule}>
          <div className={styles.row}>
            <div className={styles.detail}>
              <h3>One issue</h3>
              <p>{fees.single.example}</p>
              <ul className={styles.worksheet}>
                {fees.single.worksheet.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <p className={styles.price}>
              {fees.rate}
              <span>of the amount</span>
            </p>
          </div>

          <div className={styles.row}>
            <div className={styles.detail}>
              <h3>{fees.multiple.heading}</h3>
              <p>{fees.multiple.example}</p>
            </div>
            <p className={styles.price}>
              {fees.rate}
              <span>for each issue</span>
            </p>
          </div>

          <div className={styles.row}>
            <div className={styles.detail}>
              <h3>{fees.question.heading}</h3>
              <p>{fees.question.summary}</p>
              <p className={styles.example}>{fees.question.example}</p>
            </div>
            <p className={styles.price}>
              <span className={styles.before}>starting at</span>
              {fees.question.startingAt}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
