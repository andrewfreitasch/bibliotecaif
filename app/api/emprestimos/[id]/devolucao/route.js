import { lerId, respostaDeErro } from "@/lib/api";
import { devolverEmprestimo } from "@/lib/services/emprestimos";

// PATCH /api/emprestimos/1/devolucao  -> registra a devolução
export async function PATCH(request, { params }) {
  try {
    const id = await lerId(params);
    return Response.json(devolverEmprestimo(id));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
