// Dados do KORVIL na cabeca do alfa: preferencias.
// Tudo que ja se sabe dele, adiantado; o que mudar, atualiza depois sem apagar.
(function (global) {
  "use strict";
  var dado = [
  "responder resumido e direto, sem detalhar a toa",
  "executar direto quando ele mandar, sem pedir permissao de novo no chat",
  "resultado real, renderizado e visivel, nada de simulacao",
  "todo arquivo com baixar arquivo completo e copiar todo o codigo visiveis",
  "tela cheia completa, sempre horizontal, nada cortado",
  "so gratis, maior limite possivel, nunca pago",
  "nomes, letras, acentos e pontuacao exatos, conferir letra por letra",
  "confirmou uma vez, executa; nao perguntar a mesma coisa de novo",
  "ele fala as ideias, a maquina gira e faz, ele ve mudando sozinho",
  "listas numeradas com algarismos, numeros exatos, descricao curta, sem soma"
];
  if (typeof module !== "undefined" && module.exports) module.exports = dado;
  global.KorvilDados = global.KorvilDados || {};
  global.KorvilDados["preferencias"] = dado;
})(typeof window !== "undefined" ? window : globalThis);
