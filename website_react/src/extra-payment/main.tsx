/**
 * Entry point for the extra mortgage payment analysis page
 * (extra-mortgage-payment/index.html). The page body is static HTML driven by
 * calculator.ts; React only renders the shared site header and footer.
 * If analytics are added to src/main.tsx, add the same setup here.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "../styles/global.css";
import "./extra-payment.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { CONTACT_EMAIL, EXTRA_PAYMENT_PATH, questionId, questions } from "../content";
import { startCalculator } from "./calculator";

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

document.getElementById("xp-email")!.setAttribute("href", `mailto:${CONTACT_EMAIL}`);

// "All questions" goes back to this page's question in the home page list
const n = questions.findIndex((q) => q.action?.href === EXTRA_PAYMENT_PATH) + 1;
if (n > 0) document.getElementById("xp-back")!.setAttribute("href", `/#${questionId(n)}`);

startCalculator();
