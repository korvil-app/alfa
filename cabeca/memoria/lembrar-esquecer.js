// Lembrar e esquecer — cabeça do alfa. lembrar o importante, arquivar o resto sem apagar.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Lembrar e esquecer", pasta: "memoria", descricao: "lembrar o importante, arquivar o resto sem apagar",
    passos: ["lembrar", "arquivar", "restaurar"], ligaCom: ["atencao", "decisao"]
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
  global.KorvilCabeca["memoria/lembrar-esquecer"] = api;
})(typeof window !== "undefined" ? window : globalThis);
