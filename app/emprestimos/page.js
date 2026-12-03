import Link from "next/link";
import { connection } from "next/server";
import { listarEmprestimos } from "@/lib/services/emprestimos";
import { listarUsuarios } from "@/lib/services/usuarios";
import { listarLivros } from "@/lib/services/livros";
import NovoEmprestimoForm from "@/components/NovoEmprestimoForm";
import BotaoDevolver from "@/components/BotaoDevolver";

export default async function PaginaEmprestimos({ searchParams }) {
  await connection();
  const { status = "abertos" } = await searchParams;
  const emprestimos = listarEmprestimos(status);

  return (
    <div>
      <h1>Empréstimos</h1>

      <h2>Novo empréstimo</h2>
      <NovoEmprestimoForm usuarios={listarUsuarios()} livros={listarLivros()} />

      <div className="barra">
        <h2>{status === "abertos" ? "Em aberto" : "Todos os empréstimos"}</h2>
        {status === "abertos" ? (
          <Link href="/emprestimos?status=todos">Ver todos</Link>
        ) : (
          <Link href="/emprestimos">Ver só os em aberto</Link>
        )}
      </div>

      {emprestimos.length === 0 ? (
        <p>Nenhum empréstimo encontrado.</p>
      ) : (
        <div className="tabela-rolagem">
          <table>
            <thead>
              <tr>
                <th>Livro</th>
                <th>Usuário</th>
                <th>Emprestado em</th>
                <th>Situação</th>
              </tr>
            </thead>
            <tbody>
              {emprestimos.map((e) => (
                <tr key={e.id}>
                  <td>{e.livro_titulo}</td>
                  <td>{e.usuario_nome}</td>
                  <td>{e.data_emprestimo}</td>
                  <td>
                    {e.data_devolucao ? (
                      <span className="etiqueta">Devolvido em {e.data_devolucao}</span>
                    ) : (
                      <BotaoDevolver id={e.id} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
