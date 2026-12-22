// Combinar ideias — cabeça do alfa. juntar ideias de todas as IAs em uma criação.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Combinar ideias", pasta: "imaginacao", descricao: "juntar ideias de todas as IAs em uma criação",
    passos: ["coletar", "combinar", "criar"], ligaCom: ["pensamento", "biblioteca"]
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
  global.KorvilCabeca["imaginacao/combinar-ideias"] = api;
})(typeof window !== "undefined" ? window : globalThis);
