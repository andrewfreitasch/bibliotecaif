import { connection } from "next/server";
import { lerCorpo, respostaDeErro } from "@/lib/api";
import { livroSchema } from "@/lib/validacao";
import { criarLivro, listarLivros } from "@/lib/services/livros";

// GET /api/livros?busca=texto  -> lista os livros
export async function GET(request) {
  await connection(); // sempre buscar dados novos no banco
  try {
    const busca = request.nextUrl.searchParams.get("busca") || "";
    return Response.json(listarLivros(busca));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}

// POST /api/livros  -> cadastra um livro
export async function POST(request) {
  try {
    const dados = await lerCorpo(request, livroSchema);
    return Response.json(criarLivro(dados), { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
