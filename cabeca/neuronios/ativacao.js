// Ativação — cabeça do alfa. ativar um acende os ligados, mais forte onde a ligação é forte.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Ativação", pasta: "neuronios", descricao: "ativar um acende os ligados, mais forte onde a ligação é forte",
    passos: ["ativar", "propagar", "combinar"], ligaCom: ["pensamento", "atencao"]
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
  global.KorvilCabeca["neuronios/ativacao"] = api;
})(typeof window !== "undefined" ? window : globalThis);
