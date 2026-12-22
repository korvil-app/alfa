// Contexto e intenção — cabeça do alfa. entender o que ele realmente quer, sem configurar nada.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Contexto e intenção", pasta: "entendimento", descricao: "entender o que ele realmente quer, sem configurar nada",
    passos: ["contexto", "intenção", "executar exatamente"], ligaCom: ["atencao", "decisao"]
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
  global.KorvilCabeca["entendimento/contexto-intencao"] = api;
})(typeof window !== "undefined" ? window : globalThis);
