import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// Apply dark mode class from localStorage before render to prevent flash
const stored = localStorage.getItem('memoir.data.v1');
if (stored) {
  try {
    const data = JSON.parse(stored);
    if (data.theme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch {}
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
