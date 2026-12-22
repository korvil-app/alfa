// Pensamento prático — cabeça do alfa. botar a mão na massa e construir.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Pensamento prático", pasta: "pensamento", descricao: "botar a mão na massa e construir",
    passos: ["começar", "construir", "testar", "entregar"], ligaCom: ["kai", "forja", "omega"]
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
  global.KorvilCabeca["pensamento/pensamento-pratico"] = api;
})(typeof window !== "undefined" ? window : globalThis);
