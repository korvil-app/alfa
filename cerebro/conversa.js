// ALFA cerebro — estuda a aula do K-TP e guarda memoria, inteligencia
// e conhecimento dentro da cabeca. Inteligencia dentro do cerebro,
// memoria dentro do cerebro, mentalidade junto. Nada separado a toa.
(function (raiz, fabrica) {
  var api = fabrica();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.KorvilCerebroConversa = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  var guardado = [];
  // Estudar: pares aprovados viram conhecimento guardado.
  function estudar(pares, licao, memoriaAtiva) {
    (pares || []).forEach(function(p){
      var item = { pergunta: p.pergunta, resposta: p.resposta,
        mestres: p.mestres || [], assunto: licao ? licao.assunto : "conversa",
        em: new Date().toISOString() };
      guardado.push(item);
      if (memoriaAtiva && memoriaAtiva.lembrar)
        memoriaAtiva.lembrar(p.pergunta + " => " + p.resposta, "treino-conversa-ktp");
    });
    return { guardados: (pares || []).length, total: guardado.length };
  }
  // Recordar para responder: busca no que estudou, sem generico vazio.
  function recordar(texto) {
    var ps = String(texto||"").toLowerCase().split(/\W+/).filter(function(p){return p.length>2;});
    return guardado.map(function(g){
      var pontos = ps.filter(function(p){
        return (g.pergunta+" "+g.resposta).toLowerCase().indexOf(p) >= 0;
      }).length;
      return { item: g, pontos: pontos };
    }).filter(function(r){ return r.pontos > 0; })
      .sort(function(a,b){ return b.pontos - a.pontos; })
      .map(function(r){ return r.item; });
  }
  function responderBase(texto) {
    var achou = recordar(texto);
    return achou.length ? achou[0].resposta : null; // null = ainda nao aprendeu, nao inventa
  }
  return { estudar: estudar, recordar: recordar, responderBase: responderBase,
    total: function(){ return guardado.length; } };
});
