// Renovação dos prompts mestres — cabeça do alfa. renovam sozinhos com IA/função nova.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Renovação dos prompts mestres", pasta: "prompts-mestres", descricao: "renovam sozinhos com IA/função nova",
    passos: ["detectar novo", "atualizar prompt", "propagar para todas"], ligaCom: ["alfa", "sok"]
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
  global.KorvilCabeca["prompts-mestres/renovacao"] = api;
})(typeof window !== "undefined" ? window : globalThis);
