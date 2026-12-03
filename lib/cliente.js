// Função usada pelos componentes do navegador para chamar a nossa API.
// Retorna { ok, status, dados } para facilitar o tratamento de erros.
export async function chamarApi(url, metodo = "GET", corpo) {
  try {
    const resposta = await fetch(url, {
      method: metodo,
      headers: corpo ? { "Content-Type": "application/json" } : undefined,
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
    const dados = resposta.status === 204 ? null : await resposta.json();
    return { ok: resposta.ok, status: resposta.status, dados };
  } catch {
    return { ok: false, status: 0, dados: { erro: "Falha na comunicação. Atualize a página para conferir os dados." } };
  }
}
