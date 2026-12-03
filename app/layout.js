import "./globals.css";
import Menu from "@/components/Menu";

export const metadata = {
  title: "Biblioteca",
  description: "Sistema de gerenciamento de biblioteca",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Menu />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
