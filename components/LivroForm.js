"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";

// Formulário usado tanto para CADASTRAR quanto para EDITAR um livro.
// Se receber a prop "livro", está em modo de edição.
export default function LivroForm({ livro }) {
  const router = useRouter();
  const [campos, setCampos] = useState({
    titulo: livro?.titulo ?? "",
    autor: livro?.autor ?? "",
    ano_publicacao: livro?.ano_publicacao ?? "",
    quantidade: livro?.quantidade ?? 1,
  });
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);

  function alterar(evento) {
    setCampos({ ...campos, [evento.target.name]: evento.target.value });
  }

  async function salvar(evento) {
    evento.preventDefault(); // evita recarregar a página
    setEnviando(true);
    setErros({});
    setMensagem("");

    // Os inputs devolvem texto; a API espera números
    const dados = {
      titulo: campos.titulo,
      autor: campos.autor,
      ano_publicacao: campos.ano_publicacao === "" ? null : Number(campos.ano_publicacao),
      quantidade: Number(campos.quantidade),
    };

    const resposta = livro
      ? await chamarApi(`/api/livros/${livro.id}`, "PUT", dados)
      : await chamarApi("/api/livros", "POST", dados);

    setEnviando(false);
    if (!resposta.ok) {
      setErros(resposta.dados.campos || {});
      setMensagem(resposta.dados.erro);
      return;
    }
    router.push(`/livros/${resposta.dados.id}`);
    router.refresh(); // recarrega os dados das páginas
  }

  return (
    <form onSubmit={salvar} className="formulario" noValidate>
      {mensagem && <p className="alerta">{mensagem}</p>}

      <label>
        Título
        <input name="titulo" value={campos.titulo} onChange={alterar} />
        {erros.titulo && <span className="erro-campo">{erros.titulo[0]}</span>}
      </label>

      <label>
        Autor
        <input name="autor" value={campos.autor} onChange={alterar} />
        {erros.autor && <span className="erro-campo">{erros.autor[0]}</span>}
      </label>

      <label>
        Ano de publicação
        <input name="ano_publicacao" type="number" value={campos.ano_publicacao} onChange={alterar} />
        {erros.ano_publicacao && <span className="erro-campo">{erros.ano_publicacao[0]}</span>}
      </label>

      <label>
        Quantidade de exemplares
        <input name="quantidade" type="number" min="0" value={campos.quantidade} onChange={alterar} />
        {erros.quantidade && <span className="erro-campo">{erros.quantidade[0]}</span>}
      </label>

      <div>
        <button type="submit" disabled={enviando}>
          {enviando ? "Salvando..." : "Salvar"}
        </button>
      </div>
    </form>
  );
}
