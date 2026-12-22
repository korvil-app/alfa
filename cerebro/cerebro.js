// ALFA — dono unico do cerebro, memoria e mentalidade.
// O codigo binario (pesos .safetensors) e o cerebro, dentro do alfa.
// Este arquivo guarda o registro/ponte dos pesos. Nao contem pesos,
// nao baixa modelo e nao treina: quem treina e o ktp, quem monta
// logica/dados e o kbd, a linguagem e o kod, quem liga e o konector.
(function (raiz) {
  "use strict";
  var registro = {
    dono: "alfa",
    exibido: "ALFA",
    papel: "cabeca, cerebro, memoria e mentalidade",
    modeloBase: null, // preencher quando ele mandar baixar/escolher
    pesos: null, // caminho/versao dos pesos treinados dele
    versoes: [],
    casca: "KORVIL", // nomes, regras e memoria por cima do modelo
    pontes: {
      linguagem: "kod/linguagem",
      logica: "kbd/versoes/interna/logica",
      treinamento: "ktp/versoes/interna/treinamento",
      konector: "kod/konector"
    }
  };
  function guardarVersao(versao) {
    if (!versao || !versao.id) return { ok: false, motivo: "versao sem id" };
    registro.versoes.push({
      id: String(versao.id),
      pesos: versao.pesos || null,
      origem: versao.origem || "ktp",
      quando: versao.quando || null
    });
    if (versao.pesos) registro.pesos = versao.pesos;
    return { ok: true, total: registro.versoes.length };
  }
  function estado() {
    return {
      dono: registro.dono,
      temModeloBase: !!registro.modeloBase,
      temPesos: !!registro.pesos,
      versoes: registro.versoes.length,
      prontoParaResponder: !!(registro.modeloBase || registro.pesos)
    };
  }
  // Primario: fazer funcionar o cerebro do ALFA, IA de verdade,
  // com treinamento do ktp. Sem modelo/pesos, nao inventa resposta
  // generica: devolve o que falta.
  function responder(prompt) {
    if (!registro.modeloBase && !registro.pesos) {
      return { ok: false, prompt: prompt || null,
        motivo: "sem modelo base/pesos ainda: escolher e treinar no ktp" };
    }
    return { ok: true, prompt: prompt || null, modelo: registro.modeloBase,
      pesos: registro.pesos, casca: registro.casca };
  }
  var api = { registro: registro, guardarVersao: guardarVersao,
    estado: estado, responder: responder };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.KorvilCerebroAlfa = api;
})(typeof window !== "undefined" ? window : globalThis);
