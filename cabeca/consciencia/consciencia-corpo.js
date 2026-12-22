// Consciência do corpo todo, na cabeça do alfa: estado de cada parte.
(function (global) {
  "use strict";
  var partes = {
    genesis: "espírito", sok: "corpo completo", estrutuario: "esqueleto",
    alfa: "cabeça", kor: "olhos", kbd: "nariz", klone: "ouvidos",
    konversa: "boca e voz", kod: "língua", armageddon: "coração",
    forja: "core", komfome: "estômago", kai: "braços", keditor: "mãos",
    escrituario: "dedos", apocalipse: "pernas", omega: "pés",
    "korvil-app": "todos juntos", kl: "armadura", kuantus: "sangue",
    sistemak: "setor serviços", ktp: "setor treinamento",
    kafortunado: "setor finanças", kalma: "setor saúde"
  };
  var estados = {};
  Object.keys(partes).forEach(function (repo) { estados[repo] = { parte: partes[repo], saude: 0.5, ultimoSinal: null, nota: "sem sinal ainda" }; });
  function sinal(repo, saude, nota) {
    if (!estados[repo]) estados[repo] = { parte: repo, saude: 0.5, ultimoSinal: null, nota: "" };
    estados[repo].saude = Math.max(0, Math.min(1, saude));
    estados[repo].nota = nota || ""; estados[repo].ultimoSinal = Date.now();
    return estados[repo];
  }
  function resumo() {
    var repos = Object.keys(estados);
    var media = repos.reduce(function (s, r) { return s + estados[r].saude; }, 0) / repos.length;
    var fracas = repos.filter(function (r) { return estados[r].saude < 0.4; });
    return { partes: repos.length, saudeMedia: +media.toFixed(3), fracas: fracas, estados: estados };
  }
  var api = { partes: partes, sinal: sinal, resumo: resumo };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilConsciencia = api;
})(typeof window !== "undefined" ? window : globalThis);
