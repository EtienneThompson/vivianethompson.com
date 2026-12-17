import { CONTACT_EMAIL, site } from "../content";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={`cover ${styles.header}`}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.name} href="#top">
          {site.name}, {site.credential}
        </a>
        <a className="button button--light" href={`mailto:${CONTACT_EMAIL}`}>
          Email me
        </a>
      </div>
    </header>
  );
}
