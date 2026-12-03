import db from "@/lib/db";
import { ErroDeNegocio, NaoEncontrado } from "@/lib/erros";

// Consulta base: traz o livro e calcula quantos exemplares estão disponíveis
// (quantidade total menos os empréstimos que ainda não foram devolvidos).
const SELECT_LIVRO = `
  SELECT l.*,
         l.quantidade - (
           SELECT COUNT(*) FROM emprestimos e
           WHERE e.livro_id = l.id AND e.data_devolucao IS NULL
         ) AS disponiveis
  FROM livros l`;

export function listarLivros(busca = "") {
  const termo = `%${busca}%`;
  return db
    .prepare(`${SELECT_LIVRO} WHERE l.titulo LIKE ? OR l.autor LIKE ? ORDER BY l.titulo`)
    .all(termo, termo);
}

export function buscarLivro(id) {
  const livro = db.prepare(`${SELECT_LIVRO} WHERE l.id = ?`).get(id);
  if (!livro) throw new NaoEncontrado("Livro não encontrado.");
  return livro;
}

export const criarLivro = db.transaction((dados) => {
  const resultado = db
    .prepare(
      `INSERT INTO livros (titulo, autor, ano_publicacao, quantidade)
       VALUES (@titulo, @autor, @ano_publicacao, @quantidade)`
    )
    .run(dados);
  return buscarLivro(resultado.lastInsertRowid);
}).immediate;

export const atualizarLivro = db.transaction((id, dados) => {
  const livro = buscarLivro(id);
  const emprestados = livro.quantidade - livro.disponiveis;
  if (dados.quantidade < emprestados) {
    throw new ErroDeNegocio(
      `Existem ${emprestados} exemplar(es) emprestado(s). A quantidade não pode ser menor que isso.`
    );
  }
  db.prepare(
    `UPDATE livros
     SET titulo = @titulo, autor = @autor, ano_publicacao = @ano_publicacao, quantidade = @quantidade
     WHERE id = @id`
  ).run({ ...dados, id });
  return buscarLivro(id);
}).immediate;

export const excluirLivro = db.transaction((id) => {
  buscarLivro(id); // lança 404 se não existir
  const { total } = db
    .prepare("SELECT COUNT(*) AS total FROM emprestimos WHERE livro_id = ?")
    .get(id);
  if (total > 0) {
    throw new ErroDeNegocio("Este livro possui empréstimos registrados e não pode ser excluído.");
  }
  db.prepare("DELETE FROM livros WHERE id = ?").run(id);
}).immediate;
