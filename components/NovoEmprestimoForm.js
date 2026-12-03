"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";

// Recebe as listas de usuários e livros já carregadas pela página (servidor)
export default function NovoEmprestimoForm({ usuarios, livros }) {
  const router = useRouter();
  const [usuarioId, setUsuarioId] = useState("");
  const [livroId, setLivroId] = useState("");
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function registrar(evento) {
    evento.preventDefault();
    setEnviando(true);
    setErros({});
    setMensagem("");

    const resposta = await chamarApi("/api/emprestimos", "POST", {
      usuario_id: Number(usuarioId),
      livro_id: Number(livroId),
    });

    setEnviando(false);
    if (!resposta.ok) {
      setErros(resposta.dados.campos || {});
      setMensagem(resposta.dados.erro);
      return;
    }
    setUsuarioId("");
    setLivroId("");
    router.refresh(); // atualiza a lista de empréstimos na mesma página
  }

  return (
    <form onSubmit={registrar} className="formulario">
      {mensagem && <p className="alerta">{mensagem}</p>}

      <label>
        Usuário
        <select value={usuarioId} onChange={(e) => setUsuarioId(e.target.value)}>
          <option value="">Selecione...</option>
          {usuarios.map((u) => (
            <option key={u.id} value={u.id}>{u.nome}</option>
          ))}
        </select>
        {erros.usuario_id && <span className="erro-campo">{erros.usuario_id[0]}</span>}
      </label>

      <label>
        Livro
        <select value={livroId} onChange={(e) => setLivroId(e.target.value)}>
          <option value="">Selecione...</option>
          {livros.map((l) => (
            <option key={l.id} value={l.id} disabled={l.disponiveis <= 0}>
              {l.titulo} ({l.disponiveis} disponível)
            </option>
          ))}
        </select>
        {erros.livro_id && <span className="erro-campo">{erros.livro_id[0]}</span>}
      </label>

      <div>
        <button type="submit" disabled={enviando}>
          {enviando ? "Registrando..." : "Registrar empréstimo"}
        </button>
      </div>
    </form>
  );
}
