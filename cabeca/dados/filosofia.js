// Dados do KORVIL na cabeca do alfa: filosofia.
// Tudo que ja se sabe dele, adiantado; o que mudar, atualiza depois sem apagar.
(function (global) {
  "use strict";
  var dado = [
  "sistema todo interligado igual Jarvis, nao cada um sozinho",
  "imaginacao primeiro, depois a logica: kai imagina, kbd monta a logica, kor constroi",
  "pensar, memorizar, aprender, praticar e assim vai",
  "cria um carro: imagina e ja comeca a construir, perguntando junto sem travar",
  "verbos mestres: criar, acionar, executar, inventar, modificar, pensar, contar e todos os demais",
  "tudo unico e novo, realista e inovador, nao ficcao",
  "kai unico: nenhuma outra criacao repete o corvo cibernetico dele"
];
  if (typeof module !== "undefined" && module.exports) module.exports = dado;
  global.KorvilDados = global.KorvilDados || {};
  global.KorvilDados["filosofia"] = dado;
})(typeof window !== "undefined" ? window : globalThis);
