-- Script de criação das tabelas (DDL) - SQLite
-- "IF NOT EXISTS" permite rodar o script várias vezes sem erro.

CREATE TABLE IF NOT EXISTS usuarios (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  nome     TEXT NOT NULL,
  email    TEXT NOT NULL UNIQUE,
  telefone TEXT
);

CREATE TABLE IF NOT EXISTS livros (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo         TEXT NOT NULL,
  autor          TEXT NOT NULL,
  ano_publicacao INTEGER,
  quantidade     INTEGER NOT NULL DEFAULT 1 CHECK (quantidade >= 0)
);

CREATE TABLE IF NOT EXISTS emprestimos (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  data_emprestimo TEXT NOT NULL DEFAULT (date('now', 'localtime')),
  data_devolucao  TEXT, -- vazio (NULL) = livro ainda não devolvido
  usuario_id      INTEGER NOT NULL REFERENCES usuarios(id),
  livro_id        INTEGER NOT NULL REFERENCES livros(id)
);
