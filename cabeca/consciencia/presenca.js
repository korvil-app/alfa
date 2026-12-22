// Presença — cabeça do alfa. saber quem está ativo, onde e fazendo o quê.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Presença", pasta: "consciencia", descricao: "saber quem está ativo, onde e fazendo o quê",
    passos: ["registrar presença", "acompanhar tudo ao mesmo tempo"], ligaCom: ["atencao", "emocao"]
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
  global.KorvilCabeca["consciencia/presenca"] = api;
})(typeof window !== "undefined" ? window : globalThis);
