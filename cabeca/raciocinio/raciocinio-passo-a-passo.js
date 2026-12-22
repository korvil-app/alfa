// Raciocínio passo a passo — cabeça do alfa. quebrar o problema em passos pequenos.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Raciocínio passo a passo", pasta: "raciocinio", descricao: "quebrar o problema em passos pequenos",
    passos: ["quebrar", "resolver passo", "juntar"], ligaCom: ["pensamento", "atencao"]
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
  global.KorvilCabeca["raciocinio/raciocinio-passo-a-passo"] = api;
})(typeof window !== "undefined" ? window : globalThis);
