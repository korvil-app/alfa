// alfa — cabeca / cerebro. Nomes exatos em codigo. So adicionando.
export const CABECA_ALFA = {
  dono: "alfa",
  partes: ["cerebro", "memoria", "mentalidade", "prompts-mestres", "biblioteca", "conhecimento", "entendimento"],
  conhecimento: { ordem: ["interno", "externo"], interno: "todos os repositorios por dentro", externo: "so quando pedir ou faltar dentro, importando para o alfa" },
  entendimento: "palavras-chave, combinacoes, contexto e intencao do criador",
  ciclo: ["pensar", "memorizar", "aprender", "praticar"],
  verbosMestres: ["criar", "inventar", "modificar", "acionar", "executar", "excluir", "permitir", "naoPermitir", "chamar", "ligar", "desligar", "pesquisar", "mostrar", "falar", "lembrar", "pensar", "contar", "aprender", "memorizar", "praticar", "imaginar", "decidir", "entender", "esquecer", "calcular", "medir", "comparar", "escolher", "planejar", "organizar", "procurar", "encontrar", "guardar", "abrir", "fechar", "enviar", "receber", "esconder", "proteger", "avisar", "perguntar", "responder", "ensinar", "treinar", "testar", "corrigir", "melhorar", "evoluir", "conectar", "desconectar", "sincronizar", "atualizar", "baixar", "copiar", "colar", "mover", "renomear", "arquivar", "restaurar", "iniciar", "pausar", "continuar", "parar", "repetir", "cancelar", "confirmar", "recusar"],
  filosofia: "sistema todo interligado igual Jarvis, sem limite, imagina primeiro depois logica",
  fluxo: { kai: "imagina", kbd: "logica", kor: "constroi" },
  inteligencia: {
    raciocinar: true, imaginarPrimeiro: true, decidir: true,
    aprenderComErro: true, pensarAntesDeAgir: true, melhorarACadaUso: true,
    modelosGratisEmUniao: "simples so o dono da funcao; dificil combina so os necessarios; se um acabar o proximo assume",
    modeloPrioritario: "gemma-4-26b-a4b-it"
  }
};
export function pensar(pedido, memoria = {}) {
  return { pedido, imaginar: true, logica: "kbd", construir: "kor",
    lembrar: Object.keys(memoria), decidir: "melhor caminho seguro, perigoso pergunta 1 vez" };
}
export function aprenderComErro(erro, contexto) {
  return { guardarResumido: true, assunto: contexto || "geral", erro: String(erro), naoRepetir: true };
}

export function contar(itens) {
  const lista = Array.isArray(itens) ? itens : Object.keys(itens || {});
  return { total: lista.length, itens: lista };
}
export function verboMestre(nome) {
  return CABECA_ALFA.verbosMestres.includes(nome)
    ? { verbo: nome, compreendidoPorTodas: true, via: "konector" }
    : { verbo: nome, compreendidoPorTodas: false, criarFuncaoFalando: true };
}

export function conhecer(pedido, achouDentro) {
  const t = String(pedido || "").toLowerCase();
  if (/senha|chave|token/.test(t)) return { fonte: "interno", motivo: "sensivel nao sai" };
  if (/internet|externo|pesquisa fora/.test(t)) return { fonte: "externo-pedido", importarParaAlfa: true };
  return achouDentro ? { fonte: "interno" } : { fonte: "externo-faltou-dentro", importarParaAlfa: true };
}
export function entenderPedido(texto, contexto = {}) {
  const limpo = String(texto || "").toLowerCase();
  const palavrasChave = limpo.split(/\s+/).filter((p) => p.length > 2);
  return { texto, palavrasChave, combinacoes: palavrasChave.slice(0, 6).join(" + "),
    contexto, intencao: palavrasChave[0] || "executar",
    conhecimento: conhecer(texto, contexto.achouDentro) };
}
