// alfa — cabeca / cerebro. Nomes exatos em codigo. So adicionando.
export const CABECA_ALFA = {
  dono: "alfa",
  partes: ["cerebro", "memoria", "mentalidade", "prompts-mestres", "biblioteca"],
  ciclo: ["pensar", "memorizar", "aprender", "praticar"],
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
