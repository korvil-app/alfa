// Praticar e evoluir — cabeça do alfa. praticar todo dia, evoluir sem ele pedir.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Praticar e evoluir", pasta: "aprendizado", descricao: "praticar todo dia, evoluir sem ele pedir",
    passos: ["praticar", "evoluir", "propagar para todas"], ligaCom: ["cerebro", "consciencia"]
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
  global.KorvilCabeca["aprendizado/praticar-evoluir"] = api;
})(typeof window !== "undefined" ? window : globalThis);
