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
    "atencao-foco.js",
    "foco-continuo.js",
    "prioridade.js"
  ],
  "biblioteca": [
    "camadas.js",
    "dicionario.js"
  ],
  "cerebro": [
    "ciclo.js",
    "inteligencia.js",
    "raciocinio.js"
  ],
  "conhecimento": [
    "externo.js",
    "interno.js"
  ],
  "consciencia": [
    "consciencia-corpo.js",
    "estado-do-corpo.js",
    "presenca.js"
  ],
  "dados": [
    "corpo-universal.js",
    "estado-e-pendencias.js",
    "filosofia.js",
    "konector-camadas.js",
    "modelos-gratis.js",
    "objetivos.js",
    "preferencias.js",
    "prioridades.js",
    "quem-e-korvil.js",
    "regras.js"
  ],
  "decisao": [
    "decisao-julgamento.js",
    "escolha.js",
    "risco.js"
  ],
  "emocao": [
    "emocao-personalidade.js",
    "estado.js",
    "personalidade-por-ia.js"
  ],
  "entendimento": [
    "contexto-intencao.js",
    "palavras-chave.js"
  ],
  "imaginacao": [
    "combinar-ideias.js",
    "imaginar-criar.js"
  ],
  "intencao": [
    "objetivo.js",
    "persistencia.js",
    "vontade-iniciativa.js"
  ],
  "linguagem": [
    "falar-entender.js",
    "nomes-exatos.js"
  ],
  "memoria": [
    "arquivos-repositorios.js",
    "lembrar-esquecer.js",
    "resumo-por-assunto.js"
  ],
  "mentalidade": [
    "filosofia.js",
    "verbos-mestres.js"
  ],
  "neuronios": [
    "ativacao.js",
    "neuronios.js",
    "sinapses.js"
  ],
  "pensamento": [
    "pensamento-criativo.js",
    "pensamento-critico.js",
    "pensamento-estrategico.js",
    "pensamento-intuitivo.js",
    "pensamento-logico.js",
    "pensamento-matematico.js",
    "pensamento-pratico.js",
    "pensamento-profundo.js",
    "pensamento-rapido.js",
    "pensamento-sistemico.js",
    "pensamento-verbal.js",
    "pensamento-visual.js"
  ],
  "percepcao": [
    "percepcao-auditiva.js",
    "percepcao-contexto.js",
    "percepcao-visual.js"
  ],
  "prompts-mestres": [
    "por-ia.js",
    "renovacao.js"
  ],
  "raciocinio": [
    "raciocinio-abdutivo.js",
    "raciocinio-analogia.js",
    "raciocinio-causa-efeito.js",
    "raciocinio-contrafactual.js",
    "raciocinio-dedutivo.js",
    "raciocinio-hipoteses.js",
    "raciocinio-indutivo.js",
    "raciocinio-passo-a-passo.js",
    "raciocinio-probabilidade.js",
    "raciocinio-sistemico.js"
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
