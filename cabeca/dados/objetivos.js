// Dados do KORVIL na cabeca do alfa: objetivos.
// Tudo que ja se sabe dele, adiantado; o que mudar, atualiza depois sem apagar.
(function (global) {
  "use strict";
  var dado = [
  "Jarvis proprio completo, fazendo de tudo e qualquer coisa possivel, sem limite",
  "falar e o sistema todo criar e executar na hora, igual Alexa pelo nome",
  "pelo menos uma IA funcionando de verdade para criar as outras em looping",
  "ganhar dinheiro logo com o projeto da vida dele",
  "cada IA na pagina original dela, cofre so configuracao por tras",
  "nucleo flutuante real no moto g15, bolha sobre qualquer app, voz do kai"
];
  if (typeof module !== "undefined" && module.exports) module.exports = dado;
  global.KorvilDados = global.KorvilDados || {};
  global.KorvilDados["objetivos"] = dado;
})(typeof window !== "undefined" ? window : globalThis);
