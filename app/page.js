import Link from "next/link";
import { connection } from "next/server";
import { resumoDoPainel } from "@/lib/services/painel";

export default async function Inicio() {
  await connection(); // busca dados novos no banco a cada acesso
  const resumo = resumoDoPainel();

  return (
    <div>
      <h1>Painel da Biblioteca</h1>
      <div className="cartoes">
        <Link href="/livros" className="cartao">
          <strong>{resumo.livros}</strong> livros cadastrados
        </Link>
        <Link href="/usuarios" className="cartao">
          <strong>{resumo.usuarios}</strong> usuários
        </Link>
        <Link href="/emprestimos" className="cartao">
          <strong>{resumo.emprestimosAbertos}</strong> empréstimos em aberto
        </Link>
      </div>
    </div>
  );
}
