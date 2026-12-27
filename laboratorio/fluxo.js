// Fluxo leve do laboratorio: a casca puxa, nao carrega tudo de uma vez
window.KorvilFluxo={
 fila:[],treinando:{},
 mandar(texto,alvo){this.fila.push({texto,alvo:alvo||'todas',quando:Date.now()});return this.fila.length},
 treinar(texto){return this.mandar(texto,'todas')},
 vozParaBinario(texto){return [...new TextEncoder().encode(texto)].map(b=>b.toString(2).padStart(8,'0')).join(' ')},
 genesisPrompt(texto){return 'GENESIS: execute e evolua -> '+texto}
};
