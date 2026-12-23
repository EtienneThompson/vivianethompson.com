/**
 * Entry point for the RMD calculator page (rmd-calculator/index.html).
 * The page body is static HTML driven by calculator.js; React only renders
 * the shared site header and footer.
 * If analytics are added to src/main.tsx, add the same setup here.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "../styles/global.css";
import "./rmd.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { CONTACT_EMAIL, RMD_PATH, questionId, questions } from "../content";
import "./calculator.js";

createRoot(document.getElementById("site-header")!).render(
  <StrictMode>
    <Header homeHref="/" />
  </StrictMode>,
);
createRoot(document.getElementById("site-footer")!).render(
  <StrictMode>
    <Footer />
  </StrictMode>,
);

document.getElementById("rmd-email")!.setAttribute("href", `mailto:${CONTACT_EMAIL}`);

// "All questions" goes back to this page's question in the home page list
const n = questions.findIndex((q) => q.action?.href === RMD_PATH) + 1;
if (n > 0) document.getElementById("rmd-back")!.setAttribute("href", `/#${questionId(n)}`);
