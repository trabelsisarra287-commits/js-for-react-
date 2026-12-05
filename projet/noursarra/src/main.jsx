import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "leaflet/dist/leaflet.css";
import "./styles/global.css";
import "./styles/map.css";
import "./styles/station.css";
import "./styles/manager.css";
import "./styles/admin.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Élément #root introuvable dans index.html.");
}

createRoot(rootElement).render(<App />);
