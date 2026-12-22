// Dados do KORVIL na cabeca do alfa: regras.
// Tudo que ja se sabe dele, adiantado; o que mudar, atualiza depois sem apagar.
(function (global) {
  "use strict";
  var dado = [
  "so adicionar e organizar, nunca apagar nem mexer em index original",
  "cada coisa no repositorio dono, konector so chama e ativa",
  "em codigo/comando nome exato do repositorio, sem acento: armageddon com dois d",
  "chaves so no cofre do Cloudflare, nunca em chat, codigo ou repositorio",
  "perigoso: IA responsavel avisa e pergunta 1 vez; seguro: faz direto",
  "todas as funcoes para todas as IAs, cada uma com suas prioridades",
  "icone no canto inferior direito",
  "nomes falados completos em portugues, nunca a letra K"
];
  if (typeof module !== "undefined" && module.exports) module.exports = dado;
  global.KorvilDados = global.KorvilDados || {};
  global.KorvilDados["regras"] = dado;
})(typeof window !== "undefined" ? window : globalThis);
