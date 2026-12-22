// Raciocínio causa e efeito — cabeça do alfa. se fizer isso, acontece aquilo.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Raciocínio causa e efeito", pasta: "raciocinio", descricao: "se fizer isso, acontece aquilo",
    passos: ["causa", "efeito", "prever resultado"], ligaCom: ["decisao", "pensamento"]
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
  global.KorvilCabeca["raciocinio/raciocinio-causa-efeito"] = api;
})(typeof window !== "undefined" ? window : globalThis);
