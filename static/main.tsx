import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "../app/globals.css";
import { Portfolio } from "../app/components/Portfolio";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Portfolio />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
