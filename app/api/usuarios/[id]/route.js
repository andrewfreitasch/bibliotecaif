import { connection } from "next/server";
import { lerCorpo, lerId, respostaDeErro } from "@/lib/api";
import { usuarioSchema } from "@/lib/validacao";
import { atualizarUsuario, buscarUsuario, excluirUsuario } from "@/lib/services/usuarios";

export async function GET(request, { params }) {
  await connection();
  try {
    const id = await lerId(params);
    return Response.json(buscarUsuario(id));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}

export async function PUT(request, { params }) {
  try {
    const id = await lerId(params);
    const dados = await lerCorpo(request, usuarioSchema);
    return Response.json(atualizarUsuario(id, dados));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}

export async function DELETE(request, { params }) {
  try {
    const id = await lerId(params);
    excluirUsuario(id);
    return new Response(null, { status: 204 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
