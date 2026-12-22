// Cabeça completa do alfa: compactado por fora, extenso por dentro.
// Cada coisa com sua pasta e vários arquivos dentro, tudo ligado e
// combinando pelo konector em camadas, igual neurônios e sinapses.
(function (global) {
  "use strict";
  var pastas = {
  "aprendizado": [
    "aprender-com-erro.js",
    "praticar-evoluir.js"
  ],
  "atencao": [
    "prioridade.js",
    "foco-continuo.js",
    "atencao-foco.js"
  ],
  "biblioteca": [
    "camadas.js",
    "dicionario.js"
  ],
  "cerebro": [
    "raciocinio.js",
    "inteligencia.js",
    "ciclo.js"
  ],
  "conhecimento": [
    "interno.js",
    "externo.js"
  ],
  "consciencia": [
    "estado-do-corpo.js",
    "presenca.js",
    "consciencia-corpo.js"
  ],
  "decisao": [
    "risco.js",
    "escolha.js",
    "decisao-julgamento.js"
  ],
  "emocao": [
    "personalidade-por-ia.js",
    "estado.js",
    "emocao-personalidade.js"
  ],
  "entendimento": [
    "palavras-chave.js",
    "contexto-intencao.js"
  ],
  "imaginacao": [
    "imaginar-criar.js",
    "combinar-ideias.js"
  ],
  "linguagem": [
    "nomes-exatos.js",
    "falar-entender.js"
  ],
  "memoria": [
    "resumo-por-assunto.js",
    "arquivos-repositorios.js",
    "lembrar-esquecer.js"
  ],
  "mentalidade": [
    "filosofia.js",
    "verbos-mestres.js"
  ],
  "neuronios": [
    "sinapses.js",
    "ativacao.js",
    "neuronios.js"
  ],
  "pensamento": [
    "pensamento-rapido.js",
    "pensamento-profundo.js",
    "pensamento-criativo.js",
    "pensamento-logico.js",
    "pensamento-visual.js",
    "pensamento-verbal.js",
    "pensamento-estrategico.js",
    "pensamento-critico.js",
    "pensamento-intuitivo.js",
    "pensamento-sistemico.js",
    "pensamento-matematico.js",
    "pensamento-pratico.js"
  ],
  "prompts-mestres": [
    "renovacao.js",
    "por-ia.js"
  ]
};
  function listar() { return pastas; }
  function total() {
    return Object.keys(pastas).reduce(function (s, p) { return s + pastas[p].length; }, 0);
  }
  var api = { pastas: pastas, listar: listar, total: total };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilCabecaCompleta = api;
})(typeof window !== "undefined" ? window : globalThis);
