// ALFA cabeca/cerebro — pensar, conhecimento, aprendizado, ciclo.
// Base pronta de modelo personalizada com as coisas do KORVIL, sem baixar sem ele mandar.
(function (raiz, fabrica) {
  var api = fabrica();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.KorvilPensarAlfa = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  // Conhecimentos dentro do cerebro, vindos das partes que ja existem.
  var CONHECIMENTOS = [
    "linguagem KOD misturada passa para K-B.D",
    "K-B.D faz logicas com imagens arquivos nomes palavras prontas e passa para K-TP",
    "K-TP treina sempre o cerebro do ALFA, o codigo binario",
    "cerebro faz ciclo: pensa, lembra, aprende, evolui, volta a pensar",
    "memoria mentalidade aprendizado dentro da cabeca do ALFA",
    "cada parte para cada repositorio, corpo nunca duplicado",
    "interna offline executa tarefas, externa online une offline e online",
    "visual primeiro, ajustes refinados aos pouquinhos",
    "KORVIL no topo, final do fluxo, todas as IAs juntas"
  ];
  // Base pronta a personalizar. Escolha e download sao dele, nada baixado aqui.
  var BASE_PRONTA = { tipo: "modelo base pronto .safetensors",
    personalizarCom: ["memoria do alfa", "mentalidade do alfa", "pares do K-TP", "logica KOD do K-B.D"],
    guardaEm: "alfa", treinaEm: "ktp", estado: "aguardando ele escolher e mandar baixar" };
  function semear(memoria) {
    CONHECIMENTOS.forEach(function (c) { memoria.lembrar(c, "cabeca-alfa"); });
    return CONHECIMENTOS.length;
  }
  // Pensar offline: recorda, cruza com mentalidade, planeja tarefa. Sem generico vazio.
  function pensar(memoria, pergunta) {
    var lembrancas = memoria.recordar(pergunta, 5);
    var resposta = lembrancas.length
      ? lembrancas.map(function (l) { return l.texto; }).join("; ")
      : "ainda nao lembro disso, vou aprender e guardar";
    var tarefa = memoria.programarTarefa({ texto: "pensar e evoluir: " + pergunta, repo: "alfa" });
    memoria.registrarEvolucao("pensou: " + pergunta);
    return { pergunta: pergunta, resposta: resposta, lembrancas: lembrancas,
      mentalidade: memoria.mentalidade, tarefa: tarefa, basePronta: BASE_PRONTA };
  }
  // Ciclo do cerebro: KOD -> K-B.D -> K-TP -> ALFA -> volta.
  function ciclo(memoria, logicaKod, treinamento) {
    semear(memoria);
    var pacote = logicaKod.passarParaTreinador();
    var evolucao = treinamento.ciclo(pacote, memoria);
    var pensamento = pensar(memoria, "cerebro ALFA funcionar como IA de verdade");
    return { pacote: pacote, evolucao: evolucao, pensamento: pensamento };
  }
  return { conhecimentos: CONHECIMENTOS, basePronta: BASE_PRONTA,
    semear: semear, pensar: pensar, ciclo: ciclo };
});
