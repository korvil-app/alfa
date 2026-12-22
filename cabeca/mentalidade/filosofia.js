// Filosofia — cabeça do alfa. tudo funciona e faz de tudo, qualquer coisa possível, sem limite.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Filosofia", pasta: "mentalidade", descricao: "tudo funciona e faz de tudo, qualquer coisa possível, sem limite",
    passos: ["imaginar primeiro", "depois a lógica", "construir"], ligaCom: ["pensamento", "imaginacao"]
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
  global.KorvilCabeca["mentalidade/filosofia"] = api;
})(typeof window !== "undefined" ? window : globalThis);
