import { connection } from "next/server";
import { lerCorpo, lerId, respostaDeErro } from "@/lib/api";
import { livroSchema } from "@/lib/validacao";
import { atualizarLivro, buscarLivro, excluirLivro } from "@/lib/services/livros";

// GET /api/livros/1
export async function GET(request, { params }) {
  await connection();
  try {
    const id = await lerId(params);
    return Response.json(buscarLivro(id));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}

// PUT /api/livros/1
export async function PUT(request, { params }) {
  try {
    const id = await lerId(params);
    const dados = await lerCorpo(request, livroSchema);
    return Response.json(atualizarLivro(id, dados));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}

// DELETE /api/livros/1
export async function DELETE(request, { params }) {
  try {
    const id = await lerId(params);
    excluirLivro(id);
    return new Response(null, { status: 204 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
