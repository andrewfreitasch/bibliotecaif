// Popula o banco com dados de exemplo.
// Uso: npm run db:seed
const Database = require("better-sqlite3");
const fs = require("node:fs");
const path = require("node:path");

const caminho = process.env.DATABASE_PATH || "data/biblioteca.db";
fs.mkdirSync(path.dirname(caminho), { recursive: true });

const db = new Database(caminho);
db.pragma("foreign_keys = ON");
db.exec(fs.readFileSync(path.join(__dirname, "..", "db", "schema.sql"), "utf-8"));

const popular = db.transaction(() => {
  // Apaga os dados antigos (na ordem certa por causa das chaves estrangeiras)
  db.exec("DELETE FROM emprestimos; DELETE FROM livros; DELETE FROM usuarios;");
  db.exec("DELETE FROM sqlite_sequence;"); // reinicia os IDs

  const inserirLivro = db.prepare(
    "INSERT INTO livros (titulo, autor, ano_publicacao, quantidade) VALUES (?, ?, ?, ?)"
  );
  inserirLivro.run("Dom Casmurro", "Machado de Assis", 1899, 3);
  inserirLivro.run("O Cortiço", "Aluísio Azevedo", 1890, 2);
  inserirLivro.run("Vidas Secas", "Graciliano Ramos", 1938, 2);
  inserirLivro.run("Capitães da Areia", "Jorge Amado", 1937, 1);
  inserirLivro.run("O Tempo e o Vento", "Erico Verissimo", 1949, 1);

  const inserirUsuario = db.prepare(
    "INSERT INTO usuarios (nome, email, telefone) VALUES (?, ?, ?)"
  );
  inserirUsuario.run("Ana Souza", "ana@exemplo.com", "(51) 99999-0001");
  inserirUsuario.run("Bruno Lima", "bruno@exemplo.com", "(51) 99999-0002");
  inserirUsuario.run("Carla Dias", "carla@exemplo.com", null);

  const inserirEmprestimo = db.prepare(
    "INSERT INTO emprestimos (usuario_id, livro_id, data_emprestimo, data_devolucao) VALUES (?, ?, ?, ?)"
  );
  inserirEmprestimo.run(1, 1, "2026-11-03", null);
  inserirEmprestimo.run(2, 4, "2026-11-10", null);
  inserirEmprestimo.run(3, 2, "2026-10-20", "2026-10-30");
});

popular.immediate();
db.close();
console.log("Banco populado com dados de exemplo em", caminho);
