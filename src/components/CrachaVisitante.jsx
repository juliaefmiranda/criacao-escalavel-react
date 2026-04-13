export default function CrachaVisitante({ nome, acesso }) {
  return (
    <div className="card">
      <h2>{nome}</h2>
      <p>Nível de acesso: {acesso}</p>
    </div>
  );
}
