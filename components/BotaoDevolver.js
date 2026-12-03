"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";

export default function BotaoDevolver({ id }) {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);

  async function devolver() {
    setEnviando(true);
    const resposta = await chamarApi(`/api/emprestimos/${id}/devolucao`, "PATCH");
    setEnviando(false);
    if (!resposta.ok) {
      alert(resposta.dados.erro);
      return;
    }
    router.refresh();
  }

  return (
    <button onClick={devolver} disabled={enviando}>
      {enviando ? "..." : "Registrar devolução"}
    </button>
  );
}
