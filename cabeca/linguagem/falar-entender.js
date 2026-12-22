// Falar e entender — cabeça do alfa. nome falado reconhece na hora, igual Alexa.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Falar e entender", pasta: "linguagem", descricao: "nome falado reconhece na hora, igual Alexa",
    passos: ["ouvir nome", "aguardar comando", "parou de falar, executa"], ligaCom: ["klone", "konversa", "entendimento"]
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
  global.KorvilCabeca["linguagem/falar-entender"] = api;
})(typeof window !== "undefined" ? window : globalThis);
