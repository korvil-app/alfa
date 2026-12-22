// Nomes exatos — cabeça do alfa. em código/comando, nome exato do repositório, sem acento.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Nomes exatos", pasta: "linguagem", descricao: "em código/comando, nome exato do repositório, sem acento",
    passos: ["conferir letra por letra", "recusar errado com sugestão"], ligaCom: ["kod", "biblioteca"]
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
  global.KorvilCabeca["linguagem/nomes-exatos"] = api;
})(typeof window !== "undefined" ? window : globalThis);
