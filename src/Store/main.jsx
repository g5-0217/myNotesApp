import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Page0 } from "./Page0";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Page0 />
    </StrictMode>
);