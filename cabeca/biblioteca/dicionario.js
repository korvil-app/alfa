// Dicionário de tudo — cabeça do alfa. o que cada coisa é, onde está, para que serve.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Dicionário de tudo", pasta: "biblioteca", descricao: "o que cada coisa é, onde está, para que serve",
    passos: ["nomear exato", "descrever", "ligar"], ligaCom: ["linguagem", "conhecimento"]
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
  global.KorvilCabeca["biblioteca/dicionario"] = api;
})(typeof window !== "undefined" ? window : globalThis);
