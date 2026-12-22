// Prioridade — cabeça do alfa. urgência, importância e relevância decidem o foco.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Prioridade", pasta: "atencao", descricao: "urgência, importância e relevância decidem o foco",
    passos: ["pontuar", "ordenar", "focar"], ligaCom: ["decisao", "memoria"]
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
  global.KorvilCabeca["atencao/prioridade"] = api;
})(typeof window !== "undefined" ? window : globalThis);
