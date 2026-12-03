"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";

// Mesmo padrão do LivroForm: cadastra ou edita (se receber "usuario")
export default function UsuarioForm({ usuario }) {
  const router = useRouter();
  const [campos, setCampos] = useState({
    nome: usuario?.nome ?? "",
    email: usuario?.email ?? "",
    telefone: usuario?.telefone ?? "",
  });
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);

  function alterar(evento) {
    setCampos({ ...campos, [evento.target.name]: evento.target.value });
  }

  async function salvar(evento) {
    evento.preventDefault();
    setEnviando(true);
    setErros({});
    setMensagem("");

    const dados = { ...campos, telefone: campos.telefone === "" ? null : campos.telefone };
    const resposta = usuario
      ? await chamarApi(`/api/usuarios/${usuario.id}`, "PUT", dados)
      : await chamarApi("/api/usuarios", "POST", dados);

    setEnviando(false);
    if (!resposta.ok) {
      setErros(resposta.dados.campos || {});
      setMensagem(resposta.dados.erro);
      return;
    }
    router.push(`/usuarios/${resposta.dados.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={salvar} className="formulario" noValidate>
      {mensagem && <p className="alerta">{mensagem}</p>}

      <label>
        Nome
        <input name="nome" value={campos.nome} onChange={alterar} />
        {erros.nome && <span className="erro-campo">{erros.nome[0]}</span>}
      </label>

      <label>
        E-mail
        <input name="email" type="email" value={campos.email} onChange={alterar} />
        {erros.email && <span className="erro-campo">{erros.email[0]}</span>}
      </label>

      <label>
        Telefone (opcional)
        <input name="telefone" value={campos.telefone} onChange={alterar} />
        {erros.telefone && <span className="erro-campo">{erros.telefone[0]}</span>}
      </label>

      <div>
        <button type="submit" disabled={enviando}>
          {enviando ? "Salvando..." : "Salvar"}
        </button>
      </div>
    </form>
  );
}
