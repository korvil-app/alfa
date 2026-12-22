// alfa — cabeca / conhecimento. Nomes exatos em codigo. So adicionando.
// Interno primeiro: todos os conteudos de todos os repositorios ja sao
// conhecidos por dentro (arquivos, codigos, memoria resumida do alfa,
// biblioteca em camadas). Externo so quando o criador pedir ou faltar
// dentro; o achado de fora e importado para dentro, resumido na memoria
// do alfa, para todas usarem depois sem pesquisar de novo.
export const CONHECIMENTO = {
  dono: "alfa",
  ordem: ["interno", "externo"],
  interno: "todos os repositorios, arquivos e codigos conhecidos por dentro",
  externo: "pesquisar por fora so quando o criador pedir ou faltar dentro",
  importar: "achado externo entra resumido na memoria do alfa",
  sensivel: "senha, chave e token nunca saem para pesquisa externa",
};
export function decidirFonte(pedido, achouDentro) {
  const t = String(pedido || "").toLowerCase();
  if (/senha|chave|token/.test(t)) return { fonte: "interno", motivo: "sensivel nao sai" };
  if (/pesquisa na internet|pesquisar fora|externo|na internet/.test(t))
    return { fonte: "externo-pedido", importarParaAlfa: true };
  if (achouDentro) return { fonte: "interno", motivo: "ja conhece por dentro" };
  return { fonte: "externo-faltou-dentro", importarParaAlfa: true };
}
export function importarParaDentro(achado, assunto) {
  return { dono: "alfa", assunto: assunto || "feito",
    resumo: String(achado || "").slice(0, 500), guardado: true,
    usarDepoisSemPesquisar: true };
}
export function buscarDentro(termos, registro) {
  const lista = Array.isArray(registro) ? registro : [];
  const busca = (Array.isArray(termos) ? termos : [termos])
    .map((t) => String(t).toLowerCase()).filter(Boolean);
  const achados = lista.filter((item) => {
    const texto = JSON.stringify(item).toLowerCase();
    return busca.some((t) => texto.includes(t));
  });
  return { fonte: "interno", total: achados.length, achados };
}
