import React, { useState, useEffect } from "react";

function Acessibilidade() {

    const [tamanho, setTamanho] = useState(
        Number(localStorage.getItem("tamanhoFonte")) || 100
    );

    const [escuro, setEscuro] = useState(
        localStorage.getItem("modoEscuro") === "true"
    );

    useEffect(() => {

        document.documentElement.style.fontSize = tamanho + "%";

        document.body.classList.toggle("modo-escuro", escuro);

        localStorage.setItem("tamanhoFonte", tamanho);

        localStorage.setItem("modoEscuro", escuro);

    }, [tamanho, escuro]);

    function aumentar() {
        setTamanho(anterior => Math.min(anterior + 10, 200));
    }

    function diminuir() {
        setTamanho(anterior => Math.max(anterior - 10, 100));
    }


    return (
        <div className="acessibilidade">

            <button type="button"
                onClick={diminuir}
                disabled={tamanho <= 100}
                aria-label="Diminuir tamanho das letras">
                A−
            </button>

            <button type="button"
                onClick={aumentar}
                disabled={tamanho >= 200}
                aria-label="Aumentar tamanho das letras">
                A+
            </button>

            <button type="button"
                onClick={() => setEscuro(!escuro)}
                aria-pressed={escuro}>
                {escuro ? "☀️ Modo claro" : "🌙 Modo escuro"}
            </button>

        
        </div>
    );
}

export default Acessibilidade;