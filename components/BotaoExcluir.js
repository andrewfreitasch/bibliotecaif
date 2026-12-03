"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";

// Botão reutilizável: exclui o registro da "url" e depois vai para "voltarPara"
export default function BotaoExcluir({ url, voltarPara }) {
  const router = useRouter();
  const [erro, setErro] = useState("");

  async function excluir() {
    if (!confirm("Tem certeza que deseja excluir?")) return;
    const resposta = await chamarApi(url, "DELETE");
    if (!resposta.ok) {
      setErro(resposta.dados.erro);
      return;
    }
    router.push(voltarPara);
    router.refresh();
  }

  return (
    <div>
      <button className="botao-perigo" onClick={excluir}>Excluir</button>
      {erro && <p className="alerta">{erro}</p>}
    </div>
  );
}
