import { useState } from "react";

export default function SenhaSecreta() {
  const [senha, setSenha] = useState("");

  return (
    <div>
      <input
        type="text"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />

      <p className={senha === "REACT123" ? "sucesso" : "erro"}>
        {senha === "REACT123" ? "Acesso Concedido" : "Acesso Negado!"}
      </p>
    </div>
  );
}
