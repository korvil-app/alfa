// Ciclo — cabeça do alfa. pensar, memorizar, aprender, praticar.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Ciclo", pasta: "cerebro", descricao: "pensar, memorizar, aprender, praticar",
    passos: ["pensar", "memorizar", "aprender", "praticar"], ligaCom: ["memoria", "aprendizado"]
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
  global.KorvilCabeca["cerebro/ciclo"] = api;
})(typeof window !== "undefined" ? window : globalThis);
