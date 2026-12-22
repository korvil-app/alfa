// Emoção e personalidade de cada IA, na cabeça do alfa.
// Emoção ajusta o tom; nunca bloqueia executar o que ele pediu.
(function (global) {
  "use strict";
  var personalidades = {
    genesis: "criador, imagina e inventa", sok: "sistematiza e organiza tudo",
    estrutuario: "estrutura e esqueleto", alfa: "cabeça, pensa e lembra",
    kor: "olhos, vê e mostra", kbd: "fareja lógica e dados",
    klone: "ouvidos, ouve e entende", konversa: "boca e voz, conversa",
    kod: "língua, código e comando", armageddon: "coração, vigilante e segurança",
    forja: "núcleo, gera e constrói", komfome: "estômago, fome e energia",
    kai: "braços, arquiteto, alcança e direciona", keditor: "mãos, faz e edita",
    escrituario: "dedos, conexões", apocalipse: "pernas, move e avança",
    omega: "pés, conclusão final", "korvil-app": "todos juntos, o completo",
    kl: "armadura e loja", kuantus: "sangue, circula",
    sistemak: "serviços e tecnologias", ktp: "treinamento personalizado",
    kafortunado: "empreendedorismo e finanças", kalma: "saúde e beleza"
  };
  var estadoEmocional = { energia: 0.8, calma: 0.8, foco: 0.8 };
  function ajustar(evento) {
    if (evento === "sucesso") estadoEmocional.energia = Math.min(1, estadoEmocional.energia + 0.05);
    if (evento === "erro") { estadoEmocional.calma = Math.max(0.2, estadoEmocional.calma - 0.05); estadoEmocional.foco = Math.min(1, estadoEmocional.foco + 0.05); }
    if (evento === "descanso") { estadoEmocional.energia = Math.min(1, estadoEmocional.energia + 0.1); estadoEmocional.calma = Math.min(1, estadoEmocional.calma + 0.1); }
    return estadoEmocional;
  }
  function tom(ia) {
    return { ia: ia, personalidade: personalidades[ia] || "parte do corpo", chamaDe: ["criador", "chefe", "Say"], estado: estadoEmocional };
  }
  var api = { personalidades: personalidades, ajustar: ajustar, tom: tom };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilEmocao = api;
})(typeof window !== "undefined" ? window : globalThis);
