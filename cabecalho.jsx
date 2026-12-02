import React from "react";
import Acessibilidade from "./Acessibilidade.jsx";

function Cabecalho({ frase, menu }) {

    const pagina = window.location.pathname.split("/").pop();

    return (
        <header>
            <img src="logo.png" alt="logo training +50" className="logo" />

            {frase && <p>{frase}</p>}

            {menu && (
                <nav>
                    {pagina !== "home.html" && (
                        <a href="home.html">Início</a>
                    )}

                    {pagina !== "perfil.html" && (
                        <a href="perfil.html">Meu perfil</a>
                    )}

                    {pagina !== "historico.html" && (
                        <a href="historico.html">Histórico</a>
                    )}
                </nav>
            )}
            <Acessibilidade />
        </header>
    );
}

export default Cabecalho;