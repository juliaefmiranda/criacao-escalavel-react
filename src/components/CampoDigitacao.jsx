import { useState } from "react";

export default function CampoDigitacao() {
  const [termo, setTermo] = useState("");

  return (
    <>
      <h1>{termo}</h1>
      <input
        type="text"
        value={termo}
        onChange={(t) => setTermo(t.target.value)}
      />
    </>
  );
}
