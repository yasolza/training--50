import React from "react";

function Saudacao() {
    const nome = localStorage.getItem("nome");

    return (
        <h2>Olá, {nome || "usuário"}!</h2>
    );
}

export default Saudacao;