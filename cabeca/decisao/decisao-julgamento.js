// Decisão e julgamento da cabeça do alfa: escolher o melhor caminho.
// Coisa perigosa pergunta 1 vez; coisa segura faz direto.
(function (global) {
  "use strict";
  var criteriosPadrao = { beneficio: 0.35, velocidade: 0.2, custo: 0.15, risco: 0.3 };
  function avaliar(opcao, criterios) {
    criterios = criterios || criteriosPadrao;
    var nota = (opcao.beneficio || 0) * criterios.beneficio
      + (opcao.velocidade || 0) * criterios.velocidade
      + (1 - (opcao.custo || 0)) * criterios.custo
      + (1 - (opcao.risco || 0)) * criterios.risco;
    return { id: opcao.id, nota: +nota.toFixed(3), perigoso: (opcao.risco || 0) >= 0.8 || !!opcao.irreversivel };
  }
  function decidir(opcoes, criterios) {
    var avaliadas = opcoes.map(function (o) { return avaliar(o, criterios); })
      .sort(function (a, b) { return b.nota - a.nota; });
    var melhor = avaliadas[0] || null;
    return { escolhida: melhor, todas: avaliadas, perguntarAntes: !!(melhor && melhor.perigoso) };
  }
  var api = { avaliar: avaliar, decidir: decidir, criteriosPadrao: criteriosPadrao };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilDecisao = api;
})(typeof window !== "undefined" ? window : globalThis);
