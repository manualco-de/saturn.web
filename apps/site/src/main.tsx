import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@saturn/ui/styles.css";
import { App } from "./App";
import { applyStoredTheme } from "./layout/useTheme";

const root = document.getElementById("root");
if (!root) throw new Error("Root element #root not found");

applyStoredTheme();
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
