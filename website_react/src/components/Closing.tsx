import { CONTACT_EMAIL, closing } from "../content";
import styles from "./Closing.module.css";

export default function Closing() {
  const [user, domain] = CONTACT_EMAIL.split("@");
  return (
    <section className={`section cover ${styles.closing}`} aria-labelledby="contact-title">
      <div className={`container ${styles.grid}`}>
        <p className={styles.scope}>{closing.scope}</p>
        <div>
          <h2 id="contact-title" className={styles.cta}>
            {closing.cta}
          </h2>
          <a className={styles.email} href={`mailto:${CONTACT_EMAIL}`}>
            {/* Let the address break before the "@" on narrow screens */}
            {user}
            <wbr />@{domain}
          </a>
        </div>
      </div>
    </section>
  );
}
