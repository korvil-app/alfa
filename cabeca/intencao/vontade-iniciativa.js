// Vontade e iniciativa — cabeça do alfa. começar sozinho, sem esperar ele pedir cada passo.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Vontade e iniciativa", pasta: "intencao", descricao: "começar sozinho, sem esperar ele pedir cada passo",
    passos: ["perceber falta", "começar", "executar", "avisar"], ligaCom: ["pensamento", "aprendizado"]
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
  global.KorvilCabeca["intencao/vontade-iniciativa"] = api;
})(typeof window !== "undefined" ? window : globalThis);
