import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Clarity from "@microsoft/clarity";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "./styles/global.css";
import App from "./App";

const clarityProjectId = import.meta.env.VITE_CLARITY_PROJECT_ID;
if (import.meta.env.PROD && clarityProjectId) {
  Clarity.init(clarityProjectId);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
