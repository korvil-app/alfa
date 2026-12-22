// Neurônios e sinapses da cabeça do alfa.
// Cada arquivo, função ou ideia é um neurônio. O konector em camadas faz as
// sinapses: um chama o outro, combina, aprende e fica mais forte com o uso.
(function (global) {
  "use strict";
  var neuronios = new Map(), sinapses = new Map();
  function chave(a, b) { return a + "->" + b; }
  function registrar(id, tipo, repo) {
    if (!neuronios.has(id)) neuronios.set(id, { id: id, tipo: tipo || "ideia", repo: repo || "alfa", usos: 0, forca: 1 });
    return neuronios.get(id);
  }
  function conectar(a, b, peso) {
    registrar(a); registrar(b);
    var k = chave(a, b);
    if (!sinapses.has(k)) sinapses.set(k, { de: a, para: b, peso: peso || 0.5, usos: 0 });
    return sinapses.get(k);
  }
  // Usar junto fortalece a sinapse (aprendizado); sem uso, enfraquece devagar.
  function usar(a, b) {
    var s = conectar(a, b); s.usos++; s.peso = Math.min(1, s.peso + 0.05);
    neuronios.get(a).usos++; neuronios.get(b).usos++;
    return s;
  }
  function enfraquecerSemUso(fator) {
    sinapses.forEach(function (s) { if (!s.usos) s.peso = Math.max(0.05, s.peso * (fator || 0.99)); });
  }
  // Ativar um neurônio acende os ligados, mais forte onde a sinapse é forte.
  function ativar(id, profundidade) {
    profundidade = profundidade == null ? 2 : profundidade;
    var acesos = new Map([[id, 1]]), fronteira = [id];
    for (var nivel = 0; nivel < profundidade; nivel++) {
      var proxima = [];
      fronteira.forEach(function (atual) {
        sinapses.forEach(function (s) {
          if (s.de === atual && !acesos.has(s.para)) { acesos.set(s.para, +(acesos.get(atual) * s.peso).toFixed(3)); proxima.push(s.para); }
        });
      });
      fronteira = proxima;
    }
    return Array.from(acesos.entries()).map(function (e) { return { id: e[0], intensidade: e[1] }; })
      .sort(function (x, y) { return y.intensidade - x.intensidade; });
  }
  function estado() { return { neuronios: neuronios.size, sinapses: sinapses.size }; }
  var api = { registrar: registrar, conectar: conectar, usar: usar, ativar: ativar, enfraquecerSemUso: enfraquecerSemUso, estado: estado };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilNeuronios = api;
})(typeof window !== "undefined" ? window : globalThis);
