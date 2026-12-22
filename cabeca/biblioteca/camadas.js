// Biblioteca em camadas — cabeça do alfa. base em todos os repositórios, dentro de cada biblioteca várias outras.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Biblioteca em camadas", pasta: "biblioteca", descricao: "base em todos os repositórios, dentro de cada biblioteca várias outras",
    passos: ["biblioteca", "bibliotecas dentro", "bola de neve sem pesar"], ligaCom: ["neuronios", "memoria"]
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
  global.KorvilCabeca["biblioteca/camadas"] = api;
})(typeof window !== "undefined" ? window : globalThis);
