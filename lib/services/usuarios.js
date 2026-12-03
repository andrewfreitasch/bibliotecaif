import db from "@/lib/db";
import { ErroDeNegocio, NaoEncontrado } from "@/lib/erros";

export function listarUsuarios() {
  return db.prepare("SELECT * FROM usuarios ORDER BY nome").all();
}

export function buscarUsuario(id) {
  const usuario = db.prepare("SELECT * FROM usuarios WHERE id = ?").get(id);
  if (!usuario) throw new NaoEncontrado("Usuário não encontrado.");
  return usuario;
}

export const criarUsuario = db.transaction((dados) => {
  const resultado = db
    .prepare("INSERT INTO usuarios (nome, email, telefone) VALUES (@nome, @email, @telefone)")
    .run(dados);
  return buscarUsuario(resultado.lastInsertRowid);
}).immediate;

export const atualizarUsuario = db.transaction((id, dados) => {
  buscarUsuario(id);
  db.prepare(
    "UPDATE usuarios SET nome = @nome, email = @email, telefone = @telefone WHERE id = @id"
  ).run({ ...dados, id });
  return buscarUsuario(id);
}).immediate;

export const excluirUsuario = db.transaction((id) => {
  buscarUsuario(id);
  const { total } = db
    .prepare("SELECT COUNT(*) AS total FROM emprestimos WHERE usuario_id = ?")
    .get(id);
  if (total > 0) {
    throw new ErroDeNegocio("Este usuário possui empréstimos registrados e não pode ser excluído.");
  }
  db.prepare("DELETE FROM usuarios WHERE id = ?").run(id);
}).immediate;
