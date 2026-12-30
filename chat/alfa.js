// ALFA — cérebro/aprendizado local sem API (parte do Chat Ao Vivo, sem API)
window.KORVIL_CHAT_PARTS=window.KORVIL_CHAT_PARTS||{};
window.KORVIL_CHAT_PARTS['ALFA']={nome:'ALFA',funcao:'cérebro/aprendizado local sem API',
aprender(t){const m=JSON.parse(localStorage.getItem('korvil-alfa')||'[]');m.push({t,quando:Date.now()});localStorage.setItem('korvil-alfa',JSON.stringify(m.slice(-100)))},
responder(t){const s=t.toLowerCase();this.aprender(t);
 if(/que horas/.test(s))return 'Agora são '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})+'.';
 if(/que dia|data de hoje/.test(s))return 'Hoje é '+new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'.';
 const c=s.match(/(-?\d+(?:[.,]\d+)?)\s*(mais|menos|vezes|dividido por|\+|-|x|\*|\/)\s*(-?\d+(?:[.,]\d+)?)/);
 if(c){const a=parseFloat(c[1].replace(',','.')),b=parseFloat(c[3].replace(',','.'));const op=c[2];const r=(op==='mais'||op==='+')?a+b:(op==='menos'||op==='-')?a-b:(op==='vezes'||op==='x'||op==='*')?a*b:(b?a/b:NaN);return 'Resultado: '+String(r).replace('.',',')+'.'}
 if(/quem transcreve/.test(s))return 'Quem transcreve é o Escrituário. O K-LONE ouve, o K-B.D corrige a lógica e a K-ONVERSA fala.';
 if(/quem (é|e) você|seu nome/.test(s))return 'Eu sou o ALFA, o cérebro local do KORVIL neste chat, ainda sem API.';
 if(/^(oi|olá|ola|e aí)/.test(s))return 'Oi. Estou ouvindo. Pode falar ou digitar.';
 return null}
};
