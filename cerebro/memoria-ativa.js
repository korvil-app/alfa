// ALFA — memoria e mentalidade utilizaveis. Dono unico: alfa.
// Cada repo guarda so a sua parte; aqui ficam so pontes, nunca o corpo duplicado.
(function (raiz, fabrica) {
  var api = fabrica();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.KorvilMemoriaAlfa = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  var CHAVE = "korvil-alfa-memoria-ativa-v1";
  // Parte de cada repositorio, como dividido. Ponte, nao copia.
  var PONTES = [
    ["genesis", "espirito fonte criacao"], ["sok", "corpo monta sistematiza"],
    ["estrutuario", "esqueleto"], ["alfa", "cabeca cerebro memoria mentalidade"],
    ["kor", "olhos visao scanner"], ["kbd", "nariz logica dados"],
    ["klone", "ouvidos clones"], ["konversa", "boca voz conversa"],
    ["kod", "lingua linguagem konector"], ["armageddon", "coracao seguranca"],
    ["forja", "core nucleo"], ["komfome", "estomago fome"],
    ["kai", "bracos arquiteto"], ["keditor", "maos editor"],
    ["escrituario", "dedos conexoes"], ["apocalipse", "pernas"],
    ["omega", "pes conclusao"], ["korvil-app", "todas juntas completo"],
    ["kl", "armadura"], ["kuantus", "sangue"],
    ["sistemak", "setor servicos"], ["ktp", "setor treinamento teste"],
    ["kafortunado", "setor dinheiro energia"], ["kalma", "setor saude"]
  ].map(function (p) {
    return { repo: p[0], parte: p[1],
      ponte: "https://korvil-app.github.io/" + p[0] + "/",
      fonte: "https://api.github.com/repos/korvil-app/" + p[0] + "/contents/" };
  });
  var MENTALIDADE = [
    "KORVIL passa as ideias, a maquina continua automaticamente",
    "visual primeiro, mostrar antes de funcionar, ajustes aos pouquinhos",
    "interna so do KORVIL, externa clientes sem sistema nem configuracoes",
    "offline interno executa tarefas programadas sem ele falar",
    "online une offline e online, mais evoluido, sem substituir o interno",
    "original so no repo dono, outros repos so pontes",
    "nomes originais exibidos originais, caminhos minusculo sem sinal sem espaco",
    "sem numero fixo, so a logica, combinacoes crescem sozinhas"
  ];
  function agora() { return new Date().toISOString(); }
  function id() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function normalizar(t) {
    return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function memoriaPadrao() {
    return { versao: 1, lembrancas: [], tarefas: [], evolucao: [], mentalidade: MENTALIDADE.slice() };
  }
  function criar(armazenamento) {
    var store = armazenamento || (typeof localStorage !== "undefined" ? localStorage : null);
    var dados = memoriaPadrao();
    if (store) {
      try { var bruto = store.getItem(CHAVE); if (bruto) dados = Object.assign(memoriaPadrao(), JSON.parse(bruto)); } catch (e) {}
    }
    function salvar() { if (store) { try { store.setItem(CHAVE, JSON.stringify(dados)); } catch (e) {} } return dados; }
    function lembrar(texto, origem) {
      var item = { id: id(), texto: String(texto), origem: origem || "interna", em: agora() };
      dados.lembrancas.push(item); salvar(); return item;
    }
    function recordar(consulta, limite) {
      var termos = normalizar(consulta).split(/\s+/).filter(Boolean);
      return dados.lembrancas.map(function (item) {
        var alvo = normalizar(item.texto + " " + item.origem);
        var pontos = termos.reduce(function (s, t) { return s + (alvo.indexOf(t) >= 0 ? 1 : 0); }, 0);
        return { item: item, pontos: pontos };
      }).filter(function (r) { return !termos.length || r.pontos > 0; })
        .sort(function (a, b) { return b.pontos - a.pontos; })
        .slice(0, limite || 10).map(function (r) { return r.item; });
    }
    function programarTarefa(tarefa) {
      var item = { id: id(), texto: String(tarefa.texto || tarefa), repo: tarefa.repo || "alfa",
        quando: tarefa.quando || null, repetir: tarefa.repetir || null,
        estado: "aguardando", criadaEm: agora() };
      dados.tarefas.push(item); salvar(); return item;
    }
    // Offline: executa o que da localmente, sem ele falar. O resto fica na fila.
    function executarOffline(executores) {
      var feitas = [];
      dados.tarefas.forEach(function (t) {
        if (t.estado !== "aguardando") return;
        if (t.quando && new Date(t.quando) > new Date()) return;
        var fn = executores && executores[t.repo];
        if (fn) { t.resultado = fn(t); t.estado = t.repetir ? "aguardando" : "feita-offline"; }
        else { t.estado = "aguardando-online"; }
        t.executadaEm = agora(); feitas.push(t);
      });
      salvar(); return feitas;
    }
    // Online: sincroniza fila e lembrancas pelo konector, sem apagar o interno.
    function sincronizarOnline(enviar) {
      var pendentes = dados.tarefas.filter(function (t) { return t.estado === "aguardando-online"; });
      if (!enviar) return Promise.resolve({ sincronizadas: 0, pendentes: pendentes.length });
      return Promise.resolve(enviar({ tarefas: pendentes, lembrancas: dados.lembrancas,
        mentalidade: dados.mentalidade })).then(function () {
        pendentes.forEach(function (t) { t.estado = "sincronizada"; t.sincronizadaEm = agora(); });
        salvar(); return { sincronizadas: pendentes.length, pendentes: 0 };
      });
    }
    function registrarEvolucao(nota) {
      var item = { id: id(), nota: String(nota), em: agora() };
      dados.evolucao.push(item); salvar(); return item;
    }
    // Le os repos pelas pontes, resumindo. Nao copia corpo nenhum para dentro do alfa.
    function lerRepos(buscar) {
      var fn = buscar || (typeof fetch !== "undefined" ? fetch : null);
      if (!fn) return Promise.resolve(PONTES.map(function (p) { return { repo: p.repo, parte: p.parte, lido: false }; }));
      return Promise.all(PONTES.map(function (p) {
        return Promise.resolve(fn(p.fonte)).then(function (r) { return r.json(); })
          .then(function (lista) {
            var nomes = Array.isArray(lista) ? lista.map(function (x) { return x.name; }) : [];
            return { repo: p.repo, parte: p.parte, lido: true, itens: nomes.length, nomes: nomes.slice(0, 20) };
          }).catch(function () { return { repo: p.repo, parte: p.parte, lido: false }; });
      })).then(function (resumo) {
        lembrar("leitura dos repos pelas pontes: " + resumo.filter(function (r) { return r.lido; }).length + " lidos", "konector");
        return resumo;
      });
    }
    return { dados: dados, pontes: PONTES, mentalidade: dados.mentalidade,
      lembrar: lembrar, recordar: recordar, programarTarefa: programarTarefa,
      executarOffline: executarOffline, sincronizarOnline: sincronizarOnline,
      registrarEvolucao: registrarEvolucao, lerRepos: lerRepos, salvar: salvar };
  }
  return { criar: criar, pontes: PONTES, mentalidade: MENTALIDADE, chave: CHAVE };
});
