import { useState } from "react";

export default function Disjuntor() {
  const [ligado, setLigado] = useState(false);

  return (
    <>
      <p>{ligado ? "Sistema ON" : "Sistema OFF"}</p>
      <button onClick={() => setLigado(!ligado)}>Mudar</button>
    </>
  );
}
