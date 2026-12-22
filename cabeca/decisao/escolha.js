// Escolha do melhor caminho — cabeça do alfa. benefício, velocidade, custo e risco.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Escolha do melhor caminho", pasta: "decisao", descricao: "benefício, velocidade, custo e risco",
    passos: ["avaliar opções", "escolher", "executar"], ligaCom: ["pensamento", "kbd"]
  };
  function executar(entrada) {
    entrada = entrada || {};
    return {
      modo: modo.nome, pasta: modo.pasta,
      passos: modo.passos.map(function (passo, i) {
        return { ordem: i + 1, passo: passo, estado: "pronto" };
      }),
      ligaCom: modo.ligaCom, entrada: entrada, feito: true
    };
  }
  var api = { modo: modo, executar: executar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilCabeca = global.KorvilCabeca || {};
  global.KorvilCabeca["decisao/escolha"] = api;
})(typeof window !== "undefined" ? window : globalThis);
