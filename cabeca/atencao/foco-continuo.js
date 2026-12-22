// Foco contínuo — cabeça do alfa. não perder o fio, continuar de onde parou.
// Compactado por fora, extenso por dentro: tabela + função genérica,
// ligado e combinando pelo konector em camadas.
(function (global) {
  "use strict";
  var modo = {
    nome: "Foco contínuo", pasta: "atencao", descricao: "não perder o fio, continuar de onde parou",
    passos: ["guardar foco", "retomar", "concluir"], ligaCom: ["consciencia", "aprendizado"]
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
  global.KorvilCabeca["atencao/foco-continuo"] = api;
})(typeof window !== "undefined" ? window : globalThis);
