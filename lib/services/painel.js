import db from "@/lib/db";

// Números exibidos na página inicial
export function resumoDoPainel() {
  const contar = (sql) => db.prepare(sql).get().total;
  return {
    livros: contar("SELECT COUNT(*) AS total FROM livros"),
    usuarios: contar("SELECT COUNT(*) AS total FROM usuarios"),
    emprestimosAbertos: contar(
      "SELECT COUNT(*) AS total FROM emprestimos WHERE data_devolucao IS NULL"
    ),
  };
}
