// Backend KORVIL — Node sem biblioteca, para rodar no PC/notebook com a Forja.
// Uso: IA_API_KEY=sua-chave node server.js   (a chave fica só no seu aparelho)
const http=require("http");
const PORT=process.env.PORT||8787;
function send(res,data,status){res.writeHead(status||200,{"Content-Type":"application/json","Access-Control-Allow-Origin":"https://korvil-app.github.io","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type"});res.end(JSON.stringify(data));}
async function chamarIA(ia,mensagem){
  if(!process.env.IA_API_KEY) return {ok:false,motivo:"IA_API_KEY não configurada no aparelho/servidor"};
  const url=process.env.IA_API_URL||"https://api.openai.com/v1/chat/completions";
  const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+process.env.IA_API_KEY},
    body:JSON.stringify({model:process.env.IA_MODELO||"gpt-4o-mini",max_tokens:800,messages:[
      {role:"system",content:"Você é a IA "+ia+" do KORVIL. Responda em pt-BR, simples e direto, só no seu nicho, sem inventar."},
      {role:"user",content:String(mensagem||"").slice(0,4000)}]})});
  const d=await r.json().catch(()=>({}));
  if(!r.ok) return {ok:false,motivo:"API respondeu "+r.status};
  return {ok:true,resposta:(d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content)||""};
}
http.createServer(async(req,res)=>{
  if(req.method==="OPTIONS") return send(res,{ok:true});
  if(req.url==="/saude") return send(res,{ok:true,backend:"KORVIL",ia_configurada:!!process.env.IA_API_KEY});
  let raw=""; req.on("data",c=>{raw+=c; if(raw.length>20000) req.destroy();});
  req.on("end",async()=>{
    let body={}; try{body=JSON.parse(raw||"{}");}catch(e){}
    if(req.url==="/api/chat") return send(res,await chamarIA(body.ia||"kai",body.mensagem));
    if(req.url==="/api/comando") return send(res,await chamarIA(body.ia||"sok","Comando: "+(body.comando||"")+" Dados: "+JSON.stringify(body.dados||{}).slice(0,2000)));
    return send(res,{ok:false,motivo:"rota não existe"},404);
  });
}).listen(PORT,()=>console.log("Backend KORVIL em http://localhost:"+PORT));
