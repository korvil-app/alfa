// Raciocínio por hipóteses — cabeça do alfa. testar caminhos antes de escolher.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Raciocínio por hipóteses", pasta: "raciocinio", descricao: "testar caminhos antes de escolher",
    passos: ["hipótese", "testar", "confirmar ou corrigir"], ligaCom: ["aprendizado", "decisao"]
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
  global.KorvilCabeca["raciocinio/raciocinio-hipoteses"] = api;
})(typeof window !== "undefined" ? window : globalThis);
