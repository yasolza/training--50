import React from "react";
import Cabecalho from "./cabecalho.jsx";

function App() {
    return (
        <Cabecalho 
        frase={document.getElementById("root").dataset.frase ?? "Sua vida com mais movimento!"}
        menu={document.getElementById("root").dataset.menu === "true"}
        />
       
    );
}

export default App;