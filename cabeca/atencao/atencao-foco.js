// Atenção e foco da cabeça do alfa: saber o que é importante na hora.
(function (global) {
  "use strict";
  var fila = [], focoAtual = null;
  function pontuar(item) {
    var agora = Date.now();
    var recencia = item.quando ? Math.max(0, 1 - (agora - item.quando) / 3600000) : 0.5;
    return +(((item.urgencia || 0) * 0.4) + ((item.importancia || 0) * 0.4) + ((item.relevancia || 0) * 0.15) + (recencia * 0.05)).toFixed(3);
  }
  function entrar(item) { item.pontos = pontuar(item); fila.push(item); fila.sort(function (a, b) { return b.pontos - a.pontos; }); return item; }
  function focar() { focoAtual = fila[0] || null; return focoAtual; }
  function concluir(id) { fila = fila.filter(function (i) { return i.id !== id; }); return focar(); }
  function estado() { return { foco: focoAtual, naFila: fila.length, proximos: fila.slice(0, 5) }; }
  var api = { entrar: entrar, focar: focar, concluir: concluir, pontuar: pontuar, estado: estado };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilAtencao = api;
})(typeof window !== "undefined" ? window : globalThis);
