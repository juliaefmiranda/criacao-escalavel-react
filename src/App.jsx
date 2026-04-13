import "./App.css";
import BotaoVerde from "./components/BotaoVerde";
import CabecalhoLoja from "./components/CabecalhoLoja";
import BotaoUniversal from "./components/BotaoUniversal";
import CrachaVisitante from "./components/CrachaVisitante";
import AvisoSistema from "./components/AvisoSistema";
import ContadorLikes from "./components/ContadorLikes";
import Disjuntor from "./components/Disjuntor";
import CampoDigitacao from "./components/CampoDigitacao";
import AcessoBancario from "./components/AcessoBancario";
import SenhaSecreta from "./components/SenhaSecreta";

export default function App() {
  return (
    <div className="App">
      <CabecalhoLoja />
      <BotaoVerde />

      <BotaoUniversal textoBotao="Login" />
      <BotaoUniversal textoBotao="Cadastrar" />

      <CrachaVisitante nome="Julia" acesso="Admin" />

      <AvisoSistema mensagem="Sucesso para entrar no sistema!" corAlerta="green" />

      <ContadorLikes />
      <Disjuntor />
      <CampoDigitacao />
      <AcessoBancario />
      <SenhaSecreta />
    </div>
  );
}
