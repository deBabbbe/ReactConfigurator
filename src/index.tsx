import { createRoot } from "react-dom/client";
import "./index.scss";
import App from "./App";

const rootElement = document.getElementById("root");

if (rootElement === null) {
  throw new Error('The root element with id "root" was not found.');
}

createRoot(rootElement).render(<App />);
