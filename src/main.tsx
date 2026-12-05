import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/index.css";

const rootEl = document.getElementById("root")!;
const tree = (
  <StrictMode>
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </BrowserRouter>
  </StrictMode>
);

const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
const prerenderedPath = rootEl.dataset.prerenderPath;
const canHydrate =
  rootEl.hasChildNodes() &&
  !rootEl.innerHTML.includes("<!--APP_HTML-->") &&
  prerenderedPath === currentPath;

if (canHydrate) {
  hydrateRoot(rootEl, tree);
} else {
  createRoot(rootEl).render(tree);
}
