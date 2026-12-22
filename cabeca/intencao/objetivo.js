// Objetivo — cabeça do alfa. o que ele quer alcançar, guardado e acompanhado.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Objetivo", pasta: "intencao", descricao: "o que ele quer alcançar, guardado e acompanhado",
    passos: ["entender objetivo", "guardar", "acompanhar", "entregar"], ligaCom: ["memoria", "decisao"]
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
  global.KorvilCabeca["intencao/objetivo"] = api;
})(typeof window !== "undefined" ? window : globalThis);
