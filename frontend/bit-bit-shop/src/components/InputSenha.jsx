import { useState } from "react";

function InputSenha() {
  const [mostrarSenha, setMostrarSenha] = useState(false);

  function handleMostrarSenha(e) {
    e.preventDefault();
    setMostrarSenha(!mostrarSenha);
  }

  return (
    <>
      <label htmlFor="senha" className="text-primaria-500">
        Senha
      </label>
      <input
        type={mostrarSenha ? "text" : "password"}
        name="senha"
        id="senha"
        className="w-95 px-2 border-2 border-primaria-500 h-11 rounded-md"
      />
      <button
        onClick={handleMostrarSenha}
        className="w-fit py-3 text-primaria-800"
      >
        Mostrar senha
      </button>
    </>
  );
}

export default InputSenha;
