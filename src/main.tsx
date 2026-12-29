import { createRoot } from "react-dom/client";
import "@fontsource-variable/anybody/standard.css";
import "@fontsource-variable/schibsted-grotesk/index.css";
import App from "@/app/App";
import "@/styles/index.css";

createRoot(document.getElementById("root")!).render(<App />);
