// Dados do KORVIL na cabeca do alfa: quem-e-korvil.
// Tudo que ja se sabe dele, adiantado; o que mudar, atualiza depois sem apagar.
(function (global) {
  "use strict";
  var dado = {
  "nome": "KORVIL",
  "grafia": "K O R V I L, nao Corvil",
  "chamarDe": [
    "criador",
    "chefe",
    "Say (pronuncia Sai)"
  ],
  "idioma": "pt-BR",
  "telefone": "moto g15",
  "projeto": "Jarvis / S.O.K. / KORVIL, IA pessoal exclusiva, todas as IAs juntas uma so e cada uma individual"
};
  if (typeof module !== "undefined" && module.exports) module.exports = dado;
  global.KorvilDados = global.KorvilDados || {};
  global.KorvilDados["quem-e-korvil"] = dado;
})(typeof window !== "undefined" ? window : globalThis);
