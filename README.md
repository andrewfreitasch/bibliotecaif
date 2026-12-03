# Biblioteca

Sistema de gerenciamento de biblioteca para a disciplina de Programação 4. O painel mostra quantos livros e usuários estão cadastrados e quantos empréstimos estão em aberto. A tela **Livros** permite buscar por título ou autor, consultar a disponibilidade e ver o histórico de cada obra.

## Executar localmente

Use Node.js 24 e npm. Na raiz do repositório, execute no PowerShell:

```powershell
npm ci
Copy-Item .env.example .env
npm run db:seed
npm run dev
```

No Linux ou macOS, use `cp .env.example .env` para copiar a configuração. Abra [a biblioteca local](http://localhost:3000).

O SQLite salva os registros no caminho definido por `DATABASE_PATH`, por padrão `data/biblioteca.db`. **Rodar o seed novamente substitui os registros** por cinco livros, três usuários e três empréstimos, dois deles em aberto. Para começar com o acervo vazio, pule o seed. A aplicação cria as tabelas no primeiro acesso ao banco.

## Usar o sistema

1. Cadastre um título e sua quantidade de exemplares em **Livros**. Em **Usuários**, cadastre a pessoa que fará o empréstimo.
2. Em **Empréstimos**, selecione a pessoa e o livro. Registrar o empréstimo reduz a disponibilidade em um exemplar.
3. Use **Registrar devolução** na lista **Em aberto** para disponibilizar o exemplar novamente. **Ver todos** inclui o histórico das devoluções.

O sistema preserva livros e usuários com histórico de empréstimos. A quantidade de exemplares pode ser reduzida até o número de empréstimos em aberto daquele livro.

## Produção local

Encerre o servidor de desenvolvimento e rode:

```sh
npm run lint
npm run build
npm start
```

## API

Importe [a coleção da Biblioteca](./Biblioteca.postman_collection.json) no Postman. Ela usa `http://localhost:3000` como URL base. Execute as requisições na ordem da coleção para usar os IDs criados durante o teste.

| Método | Rota | Operação |
| --- | --- | --- |
| GET | `/api/livros?busca=texto` | Lista livros com busca opcional por título ou autor |
| POST | `/api/livros` | Cadastra um livro |
| GET, PUT, DELETE | `/api/livros/:id` | Consulta, atualiza ou exclui um livro |
| GET, POST | `/api/usuarios` | Lista ou cadastra usuários |
| GET, PUT, DELETE | `/api/usuarios/:id` | Consulta, atualiza ou exclui um usuário |
| GET | `/api/emprestimos?status=abertos` | Lista os empréstimos em aberto por padrão. Use `status=todos` para incluir as devoluções |
| POST | `/api/emprestimos` | Registra um empréstimo com `usuario_id` e `livro_id` |
| PATCH | `/api/emprestimos/:id/devolucao` | Registra a devolução |

Envie os dados de cadastro ou edição como JSON. As criações retornam `201` e as exclusões retornam `204`. Dados inválidos retornam `400`, registros inexistentes retornam `404` e conflitos como falta de estoque, devolução repetida ou e-mail duplicado retornam `409`.
