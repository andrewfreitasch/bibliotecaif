import { connection } from "next/server";
import { lerCorpo, respostaDeErro } from "@/lib/api";
import { usuarioSchema } from "@/lib/validacao";
import { criarUsuario, listarUsuarios } from "@/lib/services/usuarios";

export async function GET(request) {
  await connection();
  try {
    return Response.json(listarUsuarios());
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}

export async function POST(request) {
  try {
    const dados = await lerCorpo(request, usuarioSchema);
    return Response.json(criarUsuario(dados), { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
