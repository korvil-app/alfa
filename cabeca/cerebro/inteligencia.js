// Inteligência — cabeça do alfa. combinar modelos grátis em união quando precisar.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Inteligência", pasta: "cerebro", descricao: "combinar modelos grátis em união quando precisar",
    passos: ["simples: só a dona", "difícil: combina as necessárias", "reserva assume se acabar"], ligaCom: ["neuronios", "consciencia"]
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
  global.KorvilCabeca["cerebro/inteligencia"] = api;
})(typeof window !== "undefined" ? window : globalThis);
