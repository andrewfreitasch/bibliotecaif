import { connection } from "next/server";
import { lerCorpo, respostaDeErro } from "@/lib/api";
import { emprestimoSchema } from "@/lib/validacao";
import { criarEmprestimo, listarEmprestimos } from "@/lib/services/emprestimos";

// GET /api/emprestimos?status=abertos  (ou status=todos)
export async function GET(request) {
  await connection();
  try {
    const status = request.nextUrl.searchParams.get("status") || "abertos";
    return Response.json(listarEmprestimos(status));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}

// POST /api/emprestimos  { "usuario_id": 1, "livro_id": 2 }
export async function POST(request) {
  try {
    const dados = await lerCorpo(request, emprestimoSchema);
    return Response.json(criarEmprestimo(dados), { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
