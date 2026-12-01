import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index1.css";
import { App } from "../App.jsx"; 
import { StoreApp } from "/StoreApp.jsx";// <-- Change this line to use "../"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);