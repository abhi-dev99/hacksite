import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
import "./styles/tokens.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {/* Vercel Web Analytics: only counts visits on the deployed site */}
    <Analytics />
  </StrictMode>,
);
