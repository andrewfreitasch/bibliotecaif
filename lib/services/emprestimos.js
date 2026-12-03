import db from "@/lib/db";
import { ErroDeNegocio, NaoEncontrado } from "@/lib/erros";
import { buscarLivro } from "@/lib/services/livros";
import { buscarUsuario } from "@/lib/services/usuarios";

// JOIN para trazer o nome do usuário e o título do livro junto com o empréstimo
const SELECT_EMPRESTIMO = `
  SELECT e.*, u.nome AS usuario_nome, l.titulo AS livro_titulo
  FROM emprestimos e
  JOIN usuarios u ON u.id = e.usuario_id
  JOIN livros l ON l.id = e.livro_id`;

// status: "abertos" (não devolvidos) ou "todos"
export function listarEmprestimos(status = "abertos") {
  const filtro = status === "abertos" ? "WHERE e.data_devolucao IS NULL" : "";
  return db
    .prepare(`${SELECT_EMPRESTIMO} ${filtro} ORDER BY e.data_emprestimo DESC, e.id DESC`)
    .all();
}

export function listarEmprestimosDoLivro(livroId) {
  return db
    .prepare(`${SELECT_EMPRESTIMO} WHERE e.livro_id = ? ORDER BY e.data_emprestimo DESC`)
    .all(livroId);
}

export function buscarEmprestimo(id) {
  const emprestimo = db.prepare(`${SELECT_EMPRESTIMO} WHERE e.id = ?`).get(id);
  if (!emprestimo) throw new NaoEncontrado("Empréstimo não encontrado.");
  return emprestimo;
}

export const criarEmprestimo = db.transaction(({ usuario_id, livro_id }) => {
  buscarUsuario(usuario_id); // lança 404 se não existir
  const livro = buscarLivro(livro_id);
  if (livro.disponiveis <= 0) {
    throw new ErroDeNegocio(`Não há exemplares disponíveis de "${livro.titulo}".`);
  }
  const resultado = db
    .prepare("INSERT INTO emprestimos (usuario_id, livro_id) VALUES (?, ?)")
    .run(usuario_id, livro_id);
  return buscarEmprestimo(resultado.lastInsertRowid);
}).immediate;

export const devolverEmprestimo = db.transaction((id) => {
  const emprestimo = buscarEmprestimo(id);
  if (emprestimo.data_devolucao) {
    throw new ErroDeNegocio("Este empréstimo já foi devolvido.");
  }
  db.prepare(
    "UPDATE emprestimos SET data_devolucao = date('now', 'localtime') WHERE id = ?"
  ).run(id);
  return buscarEmprestimo(id);
}).immediate;
