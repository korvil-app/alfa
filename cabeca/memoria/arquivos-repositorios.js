// Memória dos repositórios — cabeça do alfa. a memória é os arquivos/códigos/conteúdos de todos os repositórios, sem duplicar.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Memória dos repositórios", pasta: "memoria", descricao: "a memória é os arquivos/códigos/conteúdos de todos os repositórios, sem duplicar",
    passos: ["registrar nome e caminho", "organizar em linguagem", "usar na hora"], ligaCom: ["biblioteca", "neuronios"]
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
  global.KorvilCabeca["memoria/arquivos-repositorios"] = api;
})(typeof window !== "undefined" ? window : globalThis);
