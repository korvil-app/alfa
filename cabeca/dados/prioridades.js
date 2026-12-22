// Dados do KORVIL na cabeca do alfa: prioridades.
// Tudo que ja se sabe dele, adiantado; o que mudar, atualiza depois sem apagar.
(function (global) {
  "use strict";
  var dado = [
  "criar e executar falando",
  "todas funcionarem como IA reconhecendo ele e entendendo",
  "funcao que falta e criada na hora so falando, sem configurar",
  "interno primeiro: ja conhece tudo de todos os repositorios",
  "externo quando ele pedir ou faltar dentro, importando para dentro",
  "simples so a IA dona; dificil combina so as necessarias; se uma acabar a proxima assume"
];
  if (typeof module !== "undefined" && module.exports) module.exports = dado;
  global.KorvilDados = global.KorvilDados || {};
  global.KorvilDados["prioridades"] = dado;
})(typeof window !== "undefined" ? window : globalThis);
