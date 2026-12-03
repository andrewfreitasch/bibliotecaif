import Link from "next/link";
import { connection } from "next/server";
import { buscarOu404 } from "@/lib/paginas";
import { buscarUsuario } from "@/lib/services/usuarios";
import UsuarioForm from "@/components/UsuarioForm";
import BotaoExcluir from "@/components/BotaoExcluir";

export default async function DetalhesUsuario({ params }) {
  await connection();
  const usuario = await buscarOu404(params, buscarUsuario);

  return (
    <div>
      <Link href="/usuarios">← Voltar</Link>
      <h1>{usuario.nome}</h1>

      <h2>Editar</h2>
      <UsuarioForm key={JSON.stringify(usuario)} usuario={usuario} />

      <h2>Excluir</h2>
      <BotaoExcluir url={`/api/usuarios/${usuario.id}`} voltarPara="/usuarios" />
    </div>
  );
}
