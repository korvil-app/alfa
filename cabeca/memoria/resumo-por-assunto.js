// Resumo por assunto — cabeça do alfa. preferências, objetivos, prioridades, funções, ações, regras, lembretes, feito.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Resumo por assunto", pasta: "memoria", descricao: "preferências, objetivos, prioridades, funções, ações, regras, lembretes, feito",
    passos: ["ouvir", "resumir", "guardar por assunto"], ligaCom: ["alfa", "biblioteca"]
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
  global.KorvilCabeca["memoria/resumo-por-assunto"] = api;
})(typeof window !== "undefined" ? window : globalThis);
