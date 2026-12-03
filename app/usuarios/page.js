import Link from "next/link";
import { connection } from "next/server";
import { listarUsuarios } from "@/lib/services/usuarios";

export default async function PaginaUsuarios() {
  await connection();
  const usuarios = listarUsuarios();

  return (
    <div>
      <div className="barra">
        <h1>Usuários</h1>
        <Link href="/usuarios/novo" className="botao">+ Novo usuário</Link>
      </div>

      {usuarios.length === 0 ? (
        <p>Nenhum usuário cadastrado.</p>
      ) : (
        <div className="tabela-rolagem">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Telefone</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((usuario) => (
                <tr key={usuario.id}>
                  <td><Link href={`/usuarios/${usuario.id}`}>{usuario.nome}</Link></td>
                  <td>{usuario.email}</td>
                  <td>{usuario.telefone ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
