// Personalidade por IA — cabeça do alfa. cada IA com seu jeito, chamando de criador, chefe e Say.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Personalidade por IA", pasta: "emocao", descricao: "cada IA com seu jeito, chamando de criador, chefe e Say",
    passos: ["tom certo", "nunca bloquear executar"], ligaCom: ["konversa", "mentalidade"]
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
  global.KorvilCabeca["emocao/personalidade-por-ia"] = api;
})(typeof window !== "undefined" ? window : globalThis);
