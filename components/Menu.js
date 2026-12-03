import Link from "next/link";

export default function Menu() {
  return (
    <header className="menu">
      <nav>
        <Link href="/" className="marca">📚 Biblioteca</Link>
        <Link href="/livros">Livros</Link>
        <Link href="/usuarios">Usuários</Link>
        <Link href="/emprestimos">Empréstimos</Link>
      </nav>
    </header>
  );
}
