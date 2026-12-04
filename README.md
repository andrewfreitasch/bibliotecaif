# Biblioteca

Sistema de gerenciamento de biblioteca (livros, usuários e empréstimos) feito com Next.js e SQLite para a disciplina de Programação 4.

## Integrantes do grupo

- Andrew Freitas
- Matheus Mendes

## Como rodar

1. Instale o Node.js 24.
2. Execute `npm install` na pasta do projeto.
3. Copie `.env.example` para `.env`.
4. Execute `npm run db:seed` para criar o banco com dados de exemplo.
5. Execute `npm run dev` e acesse [localhost:3000](http://localhost:3000).

## Rotas da API

| Método | URL | Ação |
| --- | --- | --- |
| GET | `/api/livros?busca=texto` | Lista livros (busca opcional por título ou autor) |
| POST | `/api/livros` | Cadastra livro |
| GET | `/api/livros/:id` | Busca um livro |
| PUT | `/api/livros/:id` | Atualiza livro |
| DELETE | `/api/livros/:id` | Exclui livro (se não tiver empréstimos) |
| GET / POST | `/api/usuarios` | Lista / cadastra usuários |
| GET / PUT / DELETE | `/api/usuarios/:id` | Busca / atualiza / exclui usuário |
| GET | `/api/emprestimos?status=abertos` | Lista empréstimos (use `status=todos` para incluir devoluções) |
| POST | `/api/emprestimos` | Registra empréstimo |
| PATCH | `/api/emprestimos/:id/devolucao` | Registra devolução |

Para testar as rotas, importe a [coleção do Postman](./Biblioteca.postman_collection.json).
