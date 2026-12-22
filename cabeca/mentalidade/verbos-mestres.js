// Verbos mestres — cabeça do alfa. criar, acionar, executar, inventar, modificar, pensar, contar e todos os demais.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Verbos mestres", pasta: "mentalidade", descricao: "criar, acionar, executar, inventar, modificar, pensar, contar e todos os demais",
    passos: ["reconhecer o verbo", "rotear para a dona", "executar"], ligaCom: ["kod", "entendimento"]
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
  global.KorvilCabeca["mentalidade/verbos-mestres"] = api;
})(typeof window !== "undefined" ? window : globalThis);
