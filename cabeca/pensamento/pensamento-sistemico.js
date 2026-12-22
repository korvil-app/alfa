// Pensamento sistêmico — cabeça do alfa. o todo interligado, igual Jarvis.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Pensamento sistêmico", pasta: "pensamento", descricao: "o todo interligado, igual Jarvis",
    passos: ["ver o todo", "ligar as partes", "executar junto"], ligaCom: ["consciencia", "neuronios"]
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
  global.KorvilCabeca["pensamento/pensamento-sistemico"] = api;
})(typeof window !== "undefined" ? window : globalThis);
