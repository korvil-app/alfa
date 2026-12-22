// Dados do KORVIL na cabeca do alfa: modelos-gratis.
// Tudo que ja se sabe dele, adiantado; o que mudar, atualiza depois sem apagar.
(function (global) {
  "use strict";
  var dado = [
  "1 modelo prioritario diferente para cada IA, todos combinando em qualquer combinacao",
  "aparelho e offline primeiro, depois cota gratis do Cloudflare, depois APIs gratis dele em uniao, pago bloqueado",
  "2 Workers: principal com os 20 e korvil-setores com os 4 setores",
  "GitHub App korvil-genesis um so para todas as IAs e repositorios, atuais e novos"
];
  if (typeof module !== "undefined" && module.exports) module.exports = dado;
  global.KorvilDados = global.KorvilDados || {};
  global.KorvilDados["modelos-gratis"] = dado;
})(typeof window !== "undefined" ? window : globalThis);
