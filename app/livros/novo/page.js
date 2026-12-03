import Link from "next/link";
import LivroForm from "@/components/LivroForm";

export default function NovoLivro() {
  return (
    <div>
      <Link href="/livros">← Voltar</Link>
      <h1>Novo livro</h1>
      <LivroForm />
    </div>
  );
}
