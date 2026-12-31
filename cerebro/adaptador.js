// Adaptador original KORVIL — alfa/cerebro (v2 frente1, offline principal)
// Base opcional online: Transformers.js / WebLLM (Apache-2.0). Biblioteca nao copiada.
const CDN = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3';
export function status(){ return {ia:'alfa',funcao:'cerebro',offlinePrincipal:true,
  exigeDownload:'CDN na 1a vez + pesos do modelo escolhido (dezenas de MB a GBs; WebLLM: WebGPU + GBs). Depois cache.',
  semDownload:'responderOffline/resumir/classificar executam; geracao por modelo nao finge funcionar.'}; }
export async function carregar(){ try{ const m = await import(CDN); return {ok:true,fonte:'cdn',modulo:m}; }
  catch(e){ return {ok:false,motivo:String(e),fallback:'responderOffline'}; } }
export async function gerarComModelo(modulo,tarefa,modelo,entrada){
  if(!modulo?.pipeline) return {ok:false,motivo:'carregue a biblioteca e escolha um modelo primeiro'};
  const pipe = await modulo.pipeline(tarefa,modelo); return {ok:true,resultado:await pipe(entrada)}; }
const STOP = new Set('a o e de da do das dos em no na nos nas um uma uns umas que para com por se ao aos as os é ser como mais'.split(' '));
export function tokenizar(t){ return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .split(/[^a-z0-9]+/).filter(p=>p.length>2 && !STOP.has(p)); }
export function resumir(texto,maxFrases=2){ const frases=String(texto||'').split(/(?<=[.!?])\s+/).filter(Boolean);
  if(frases.length<=maxFrases) return frases.join(' ');
  const freq={}; tokenizar(texto).forEach(p=>freq[p]=(freq[p]||0)+1);
  return frases.map((f,i)=>({f,i,s:tokenizar(f).reduce((a,p)=>a+(freq[p]||0),0)}))
    .sort((a,b)=>b.s-a.s).slice(0,maxFrases).sort((a,b)=>a.i-b.i).map(x=>x.f).join(' '); }
export function classificar(texto){ const t=' '+tokenizar(texto).join(' ')+' ';
  const temas={treino:['treino','academia','musculo','exercicio','corrida'],dinheiro:['dinheiro','venda','preco','lucro','pagamento'],
    codigo:['codigo','programa','erro','funcao','app'],saude:['saude','sono','dor','medico','dieta']};
  let melhor='geral',pontos=0; for(const [tema,ps] of Object.entries(temas)){
    const s=ps.filter(p=>t.includes(' '+p)).length; if(s>pontos){pontos=s;melhor=tema;} }
  return {tema:melhor,pontos}; }
export function responderOffline(pergunta,documentos=[]){ const q=new Set(tokenizar(pergunta));
  let melhor=null; for(const d of documentos){ const texto=typeof d==='string'?d:(d.texto||'');
    const s=tokenizar(texto).filter(p=>q.has(p)).length; if(!melhor||s>melhor.s) melhor={texto,s}; }
  if(!melhor||melhor.s===0) return {ok:true,fonte:'offline-sem-modelo',resposta:null,
    motivo:'sem documento relacionado e sem modelo baixado: nao invento resposta'};
  return {ok:true,fonte:'offline-extrativo',resposta:resumir(melhor.texto,2),pontos:melhor.s}; }
export function testeOffline(){ const docs=['O treino de pernas usa agachamento e leg press na academia.',
  'A venda do produto gerou lucro no pagamento.'];
  const r=responderOffline('qual treino de pernas na academia?',docs);
  const c=classificar('treino na academia com exercicio');
  const ok=r.resposta?.includes('agachamento') && c.tema==='treino';
  return {ok,detalhe:{resposta:r,classificacao:c}}; }
