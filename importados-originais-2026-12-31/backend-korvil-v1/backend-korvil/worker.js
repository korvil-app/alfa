// Backend KORVIL — Cloudflare Worker (dono: S.O.K., roda também na Forja)
// A chave fica no Secret do servidor: IA_API_KEY. Nunca coloque a chave neste arquivo.
const NICHOS = {
  kai:"pensamento, texto e ideias", kbd:"dados, pesquisa e fontes", kor:"imagem, câmera e visual",
  konversa:"voz e comunicação", keditor:"edição de imagem e vídeo", klone:"extração e recriação sem plágio",
  kalma:"Saúde & Bem-estar Holístico, sem diagnosticar", kafortunado:"Empreendedorismo & Finanças, sem inventar números",
  ktp:"Fitness & Performance Total e Projeto Transformação, nunca ignorar dor",
  sistemak:"Serviços Gerais & Profissionais", kloja:"Marketplace oficial", komfome:"Delivery",
  alfa:"fonte, Estruturário e Biblioteca", sok:"sistema operacional e automações",
  forja:"construção no PC e celular", omega:"conclusão e entrega final"
};
const hits = new Map();
function cors(origin){
  const ok = !origin || origin === "https://korvil-app.github.io" || origin.startsWith("http://localhost");
  return {"Access-Control-Allow-Origin": ok ? (origin || "*") : "https://korvil-app.github.io",
          "Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
}
function json(data,status,origin){return new Response(JSON.stringify(data),{status:status||200,headers:{...cors(origin),"Content-Type":"application/json"}});}
function limite(ip){
  const agora=Date.now(); const lista=(hits.get(ip)||[]).filter(t=>agora-t<60000);
  if(lista.length>=30) return false; lista.push(agora); hits.set(ip,lista); return true;
}
async function chamarIA(env,ia,mensagem){
  if(!env.IA_API_KEY) return {ok:false,motivo:"IA_API_KEY não configurada no Secret do backend"};
  const url=env.IA_API_URL||"https://api.openai.com/v1/chat/completions";
  const modelo=env.IA_MODELO||"gpt-4o-mini";
  const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+env.IA_API_KEY},
    body:JSON.stringify({model:modelo,max_tokens:800,messages:[
      {role:"system",content:"Você é a IA "+ia+" do KORVIL. Nicho: "+(NICHOS[ia]||"geral")+". Responda em pt-BR, simples e direto, sem inventar. Se o assunto for de outra IA, diga qual é a dona e responda só a parte do seu nicho."},
      {role:"user",content:String(mensagem||"").slice(0,4000)}]})});
  const d=await r.json().catch(()=>({}));
  if(!r.ok) return {ok:false,motivo:"API respondeu "+r.status};
  return {ok:true,resposta:(d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content)||""};
}
export default {
  async fetch(req,env){
    const origin=req.headers.get("Origin")||"";
    if(req.method==="OPTIONS") return new Response(null,{headers:cors(origin)});
    const ip=req.headers.get("CF-Connecting-IP")||"local";
    if(!limite(ip)) return json({ok:false,motivo:"muitas chamadas, espere 1 minuto"},429,origin);
    const url=new URL(req.url);
    if(url.pathname==="/saude") return json({ok:true,backend:"KORVIL",ia_configurada:!!env.IA_API_KEY},200,origin);
    if(req.method!=="POST") return json({ok:false,motivo:"use POST"},405,origin);
    let body={}; try{body=await req.json();}catch(e){}
    if(url.pathname==="/api/chat") return json(await chamarIA(env,body.ia||"kai",body.mensagem),200,origin);
    if(url.pathname==="/api/comando"){
      const texto="Comando: "+(body.comando||"")+"\nDados: "+JSON.stringify(body.dados||{}).slice(0,2000);
      return json(await chamarIA(env,body.ia||"sok",texto),200,origin);
    }
    if(url.pathname==="/api/pesquisar"){
      const q=String(body.assunto||"").trim();
      if(!q) return json({ok:false,motivo:"assunto vazio"},400,origin);
      const r=await fetch("https://pt.wikipedia.org/w/api.php?action=opensearch&limit=5&namespace=0&format=json&search="+encodeURIComponent(q));
      const d=await r.json().catch(()=>[]);
      const fontes=(d[1]||[]).map((t,i)=>({titulo:t,resumo:d[2][i]||"",url:d[3][i]||""}));
      return json({ok:fontes.length>0,fontes},200,origin);
    }
    return json({ok:false,motivo:"rota não existe"},404,origin);
  }
};
