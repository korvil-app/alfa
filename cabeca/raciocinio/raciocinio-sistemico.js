// Raciocínio sistêmico — cabeça do alfa. raciocinar com o corpo todo junto.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Raciocínio sistêmico", pasta: "raciocinio", descricao: "raciocinar com o corpo todo junto",
    passos: ["ver o todo", "ligar partes", "decidir junto"], ligaCom: ["consciencia", "neuronios"]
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
  global.KorvilCabeca["raciocinio/raciocinio-sistemico"] = api;
})(typeof window !== "undefined" ? window : globalThis);
