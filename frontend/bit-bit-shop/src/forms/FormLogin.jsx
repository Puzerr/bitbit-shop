import { NavLink, useNavigate } from "react-router";
import BotaoSubmit from "../components/BotaoSubmit.jsx";
import InputEmail from "../components/InputEmail.jsx";
import InputSenha from "../components/InputSenha.jsx";

function FormLogin() {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col m-auto w-fit px-3 py-3"
    >
      <InputEmail />
      <InputSenha />
      <BotaoSubmit>Entrar</BotaoSubmit>
      <NavLink
        to="/esqueci-a-senha"
        className={"mx-auto mt-4 text-red-800"}
      >
        Esqueci a senha
      </NavLink>
      <NavLink to="/novo-usuario" className={"mx-auto mt-4 text-primaria-800"}>
        Criar conta
      </NavLink>
    </form>
  );
}

export default FormLogin;
