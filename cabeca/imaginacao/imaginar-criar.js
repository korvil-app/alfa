// Imaginar e criar — cabeça do alfa. fala cria um carro: imagina e já começa a construir, perguntando junto.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Imaginar e criar", pasta: "imaginacao", descricao: "fala cria um carro: imagina e já começa a construir, perguntando junto",
    passos: ["imaginar", "perguntar junto sem travar", "construir"], ligaCom: ["genesis", "kai", "kor"]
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
  global.KorvilCabeca["imaginacao/imaginar-criar"] = api;
})(typeof window !== "undefined" ? window : globalThis);
