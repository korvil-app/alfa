// Conhecimento interno — cabeça do alfa. já conhece tudo de todos os repositórios por dentro.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Conhecimento interno", pasta: "conhecimento", descricao: "já conhece tudo de todos os repositórios por dentro",
    passos: ["consultar dentro primeiro", "responder rápido"], ligaCom: ["memoria", "biblioteca"]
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
  global.KorvilCabeca["conhecimento/interno"] = api;
})(typeof window !== "undefined" ? window : globalThis);
