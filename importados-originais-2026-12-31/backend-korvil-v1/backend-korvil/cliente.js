// Cliente das bibliotecas: ligue o endereço do backend aqui, sem chave nenhuma.
export const BACKEND_KORVIL = ""; // ex.: "https://korvil-backend.seu-usuario.workers.dev"
export async function conversarComIA(ia, mensagem) {
  if (!BACKEND_KORVIL) return { ok:false, motivo:"backend ainda não ligado" };
  const r = await fetch(BACKEND_KORVIL + "/api/chat", { method:"POST", headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ ia, mensagem }) });
  return r.json();
}
