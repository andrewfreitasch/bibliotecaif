import Link from "next/link";
import { connection } from "next/server";
import { buscarOu404 } from "@/lib/paginas";
import { buscarLivro } from "@/lib/services/livros";
import { listarEmprestimosDoLivro } from "@/lib/services/emprestimos";
import LivroForm from "@/components/LivroForm";
import BotaoExcluir from "@/components/BotaoExcluir";

export default async function DetalhesLivro({ params }) {
  await connection();
  const livro = await buscarOu404(params, buscarLivro);
  const historico = listarEmprestimosDoLivro(livro.id);

  return (
    <div>
      <Link href="/livros">← Voltar</Link>
      <h1>{livro.titulo}</h1>
      <p>
        {livro.autor} · {livro.ano_publicacao ?? "ano não informado"} ·{" "}
        <strong>{livro.disponiveis} de {livro.quantidade}</strong> exemplar(es) disponível(is)
      </p>

      <h2>Editar</h2>
      {/* key: recria o formulário com os dados novos depois de salvar */}
      <LivroForm key={JSON.stringify(livro)} livro={livro} />

      <h2>Histórico de empréstimos</h2>
      {historico.length === 0 ? (
        <p>Este livro ainda não foi emprestado.</p>
      ) : (
        <ul>
          {historico.map((e) => (
            <li key={e.id}>
              {e.usuario_nome}: {e.data_emprestimo}
              {e.data_devolucao ? ` → devolvido em ${e.data_devolucao}` : " (em aberto)"}
            </li>
          ))}
        </ul>
      )}

      <h2>Excluir</h2>
      <BotaoExcluir url={`/api/livros/${livro.id}`} voltarPara="/livros" />
    </div>
  );
}
