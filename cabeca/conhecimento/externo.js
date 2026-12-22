// Conhecimento externo — cabeça do alfa. pesquisar fora quando ele pedir ou faltar dentro, importando para dentro.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Conhecimento externo", pasta: "conhecimento", descricao: "pesquisar fora quando ele pedir ou faltar dentro, importando para dentro",
    passos: ["pesquisar", "resumir", "importar para o alfa"], ligaCom: ["entendimento", "aprendizado"]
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
  global.KorvilCabeca["conhecimento/externo"] = api;
})(typeof window !== "undefined" ? window : globalThis);
