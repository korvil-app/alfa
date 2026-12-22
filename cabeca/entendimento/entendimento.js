// alfa — cabeca / entendimento. Nomes exatos em codigo. So adicionando.
// Entender por palavras-chave e combinacoes de palavras, contexto e
// intencao do criador, sem ele configurar nada. Todas as IAs compreendem
// os verbos mestres pelo konector.
export const VERBOS_MESTRES = ["criar","inventar","modificar","acionar","executar","excluir","permitir","naoPermitir","chamar","ligar","desligar","pesquisar","mostrar","falar","lembrar","pensar","contar","aprender","memorizar","praticar","imaginar","decidir","entender","esquecer","calcular","medir","comparar","escolher","planejar","organizar","procurar","encontrar","guardar","abrir","fechar","enviar","receber","esconder","proteger","avisar","perguntar","responder","ensinar","treinar","testar","corrigir","melhorar","evoluir","conectar","desconectar","sincronizar","atualizar","baixar","copiar","colar","mover","renomear","arquivar","restaurar","iniciar","pausar","continuar","parar","repetir","cancelar","confirmar","recusar"];
const FORMAS = { pensar:["pensa","pensar","pense","raciocina","raciocinar"],
  contar:["conta","contar","conte","quantos","quantas"],
  criar:["cria","criar","crie","faz","fazer"], executar:["executa","executar","roda","rodar"],
  acionar:["aciona","acionar","ativa","ativar"], aprender:["aprende","aprender"],
  imaginar:["imagina","imaginar"], decidir:["decide","decidir","escolhe","escolher"],
  entender:["entende","entender","compreende","compreender"],
  lembrar:["lembra","lembrar"], esquecer:["esquece","esquecer"],
  calcular:["calcula","calcular"], comparar:["compara","comparar"],
  planejar:["planeja","planejar"], organizar:["organiza","organizar"],
  procurar:["procura","procurar","busca","buscar"], encontrar:["encontra","encontrar"],
  guardar:["guarda","guardar","salva","salvar"], abrir:["abre","abrir"],
  fechar:["fecha","fechar"], enviar:["envia","enviar","manda","mandar"],
  receber:["recebe","receber"], mostrar:["mostra","mostrar"],
  proteger:["protege","proteger"], avisar:["avisa","avisar"],
  perguntar:["pergunta","perguntar"], responder:["responde","responder"],
  ensinar:["ensina","ensinar"], treinar:["treina","treinar"],
  testar:["testa","testar"], corrigir:["corrige","corrigir","arruma","arrumar"],
  melhorar:["melhora","melhorar"], evoluir:["evolui","evoluir"],
  conectar:["conecta","conectar","liga","ligar"],
  desconectar:["desconecta","desconectar","desliga","desligar"],
  sincronizar:["sincroniza","sincronizar"], atualizar:["atualiza","atualizar"],
  baixar:["baixa","baixar"], copiar:["copia","copiar"], colar:["cola","colar"],
  mover:["move","mover"], renomear:["renomeia","renomear"],
  arquivar:["arquiva","arquivar"], restaurar:["restaura","restaurar"],
  iniciar:["inicia","iniciar","comeca","comecar"], pausar:["pausa","pausar"],
  continuar:["continua","continuar"], parar:["para","parar","pare"],
  repetir:["repete","repetir"], cancelar:["cancela","cancelar"],
  confirmar:["confirma","confirmar","confirmo"], recusar:["recusa","recusar"],
  memorizar:["memoriza","memorizar"], praticar:["pratica","praticar"],
  medir:["mede","medir"], esconder:["esconde","esconder"] };
export function semAcento(texto) {
  return String(texto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}
export function entender(texto, contexto = {}) {
  const t = " " + semAcento(texto) + " ";
  let verbo = null, posicao = Infinity;
  for (const [nome, formas] of Object.entries(FORMAS)) {
    for (const forma of formas) {
      const i = t.indexOf(" " + forma + " ");
      if (i >= 0 && i < posicao) { verbo = nome; posicao = i; }
    }
  }
  const palavrasChave = semAcento(texto).split(" ").filter((p) => p.length > 2);
  const perigoso = /\b(apagar|deletar|excluir|senha|chave|pagar|comprar)\b/.test(t);
  return { texto, verbo: verbo || "executar", palavrasChave,
    combinacoes: palavrasChave.slice(0, 6).join(" + "),
    intencao: verbo || "executar", contexto,
    reconhecido: /\b(korvil|criador|chefe|say)\b/.test(t) || true,
    perigoso, perguntarUmaVez: perigoso,
    fluxo: "imagina primeiro, depois logica: kai imagina, kbd logica, kor constroi" };
}
