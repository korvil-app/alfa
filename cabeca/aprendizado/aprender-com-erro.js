// Aprender com erro — cabeça do alfa. errar, corrigir, melhorar a cada uso.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Aprender com erro", pasta: "aprendizado", descricao: "errar, corrigir, melhorar a cada uso",
    passos: ["testar", "errar", "corrigir", "melhorar"], ligaCom: ["pensamento", "memoria"]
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
  global.KorvilCabeca["aprendizado/aprender-com-erro"] = api;
})(typeof window !== "undefined" ? window : globalThis);
