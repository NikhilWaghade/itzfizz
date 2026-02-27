import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// StrictMode intentionally removed to prevent GSAP animations
// from double-firing during React's development double-invoke behaviour.
createRoot(document.getElementById("root")).render(<App />);
