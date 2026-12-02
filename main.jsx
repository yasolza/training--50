import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Saudacao from "./Saudacao.jsx";

createRoot(document.getElementById("root")).render(<App />);

const saudacao = document.getElementById("saudacao-react");

if (saudacao) {
    createRoot(saudacao).render(<Saudacao />);
}