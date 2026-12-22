// Sinapses — cabeça do alfa. konector em camadas ligando neurônio com neurônio.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Sinapses", pasta: "neuronios", descricao: "konector em camadas ligando neurônio com neurônio",
    passos: ["conectar", "usar junto", "fortalecer"], ligaCom: ["biblioteca", "consciencia"]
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
  global.KorvilCabeca["neuronios/sinapses"] = api;
})(typeof window !== "undefined" ? window : globalThis);
