// Prompt mestre por IA — cabeça do alfa. cada IA com seu prompt mestre, funções e automações dentro.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Prompt mestre por IA", pasta: "prompts-mestres", descricao: "cada IA com seu prompt mestre, funções e automações dentro",
    passos: ["gerar", "guardar no alfa", "usar pelo konector"], ligaCom: ["mentalidade", "biblioteca"]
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
  global.KorvilCabeca["prompts-mestres/por-ia"] = api;
})(typeof window !== "undefined" ? window : globalThis);
