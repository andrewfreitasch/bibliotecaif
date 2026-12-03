import Link from "next/link";
import { connection } from "next/server";
import { listarLivros } from "@/lib/services/livros";

export default async function PaginaLivros({ searchParams }) {
  await connection();
  const { busca = "" } = await searchParams; // lê ?busca= da URL
  const livros = listarLivros(busca);

  return (
    <div>
      <div className="barra">
        <h1>Livros</h1>
        <Link href="/livros/novo" className="botao">+ Novo livro</Link>
      </div>

      {/* Formulário simples: ao enviar, a URL vira /livros?busca=... */}
      <form className="barra">
        <input name="busca" defaultValue={busca} placeholder="Buscar por título ou autor" />
        <button type="submit" className="botao-secundario">Buscar</button>
      </form>

      {livros.length === 0 ? (
        <p>Nenhum livro encontrado.</p>
      ) : (
        <div className="tabela-rolagem">
          <table>
            <thead>
              <tr>
                <th>Título</th>
                <th>Autor</th>
                <th>Ano</th>
                <th>Disponíveis</th>
              </tr>
            </thead>
            <tbody>
              {livros.map((livro) => (
                <tr key={livro.id}>
                  <td><Link href={`/livros/${livro.id}`}>{livro.titulo}</Link></td>
                  <td>{livro.autor}</td>
                  <td>{livro.ano_publicacao ?? "-"}</td>
                  <td>{livro.disponiveis} de {livro.quantidade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
