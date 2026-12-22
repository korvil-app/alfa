// Entendimento por palavras-chave — cabeça do alfa. palavras-chave e combinações formam a interpretação.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Entendimento por palavras-chave", pasta: "entendimento", descricao: "palavras-chave e combinações formam a interpretação",
    passos: ["ouvir", "combinar palavras", "interpretar intenção"], ligaCom: ["linguagem", "pensamento"]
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
  global.KorvilCabeca["entendimento/palavras-chave"] = api;
})(typeof window !== "undefined" ? window : globalThis);
