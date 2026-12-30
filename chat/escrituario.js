// Escrituário — transcrever: só entrega o texto depois de parar (parte do Chat Ao Vivo, sem API)
window.KORVIL_CHAT_PARTS=window.KORVIL_CHAT_PARTS||{};
window.KORVIL_CHAT_PARTS['Escrituário']={nome:'Escrituário',funcao:'transcrever: só entrega o texto depois de parar',
transcrever(onFim){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){onFim('');return null}
 const r=new R();r.lang='pt-BR';r.continuous=true;r.interimResults=true;r.maxAlternatives=5;this.trechos=[];this.interino='';
 r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const res=e.results[i];const alts=[...res].map(a=>a.transcript);if(res.isFinal)this.trechos.push(alts);else this.interino=alts[0]||''}};
 r.onend=()=>{if(this.querParar){this.querParar=false;onFim(this.trechos,this.interino)}};this.r=r;r.start();return r},
parar(){this.querParar=true;try{this.r&&this.r.stop()}catch(e){}}
};
