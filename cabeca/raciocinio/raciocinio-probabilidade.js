// Raciocínio de probabilidade — cabeça do alfa. chance de dar certo e risco.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Raciocínio de probabilidade", pasta: "raciocinio", descricao: "chance de dar certo e risco",
    passos: ["contar chances", "comparar risco", "escolher"], ligaCom: ["kbd", "decisao"]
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
  global.KorvilCabeca["raciocinio/raciocinio-probabilidade"] = api;
})(typeof window !== "undefined" ? window : globalThis);
