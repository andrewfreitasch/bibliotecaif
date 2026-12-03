import Link from "next/link";
import UsuarioForm from "@/components/UsuarioForm";

export default function NovoUsuario() {
  return (
    <div>
      <Link href="/usuarios">← Voltar</Link>
      <h1>Novo usuário</h1>
      <UsuarioForm />
    </div>
  );
}
