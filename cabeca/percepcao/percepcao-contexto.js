// Percepção de contexto — cabeça do alfa. onde está, com quem, o que está acontecendo.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Percepção de contexto", pasta: "percepcao", descricao: "onde está, com quem, o que está acontecendo",
    passos: ["observar", "situar", "agir certo"], ligaCom: ["consciencia", "atencao"]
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
  global.KorvilCabeca["percepcao/percepcao-contexto"] = api;
})(typeof window !== "undefined" ? window : globalThis);
