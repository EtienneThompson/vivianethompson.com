import { CONTACT_EMAIL, site } from "../content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`cover ${styles.footer}`}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {new Date().getFullYear()} {site.name}, {site.credential}
        </p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </div>
    </footer>
  );
}
