// Risco e segurança — cabeça do alfa. perigoso pergunta 1 vez, seguro faz direto.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Risco e segurança", pasta: "decisao", descricao: "perigoso pergunta 1 vez, seguro faz direto",
    passos: ["avaliar risco", "perguntar 1 vez se perigoso", "executar"], ligaCom: ["armageddon", "atencao"]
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
  global.KorvilCabeca["decisao/risco"] = api;
})(typeof window !== "undefined" ? window : globalThis);
