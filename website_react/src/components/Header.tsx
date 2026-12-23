import { CONTACT_EMAIL, site } from "../content";
import styles from "./Header.module.css";

/** `homeHref` is where the name links: the top of this page, or the home page from a sub-page. */
export default function Header({ homeHref = "#top" }: { homeHref?: string }) {
  return (
    <header className={`cover ${styles.header}`}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.name} href={homeHref}>
          {site.name}, {site.credential}
        </a>
        <a className="button button--light" href={`mailto:${CONTACT_EMAIL}`}>
          Email me
        </a>
      </div>
    </header>
  );
}
