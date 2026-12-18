/* KORVIL UI unica (Mapa K / Torre K / ambientes, repo do Alfa).
   UM botao CG, UMA previa de camera, UM status limpo na tela.
   O motor CG e do K-O.R (kor/CG) e a voz/chat da K-ONVERSA (vozes/):
   aqui so se garante que nada duplique na tela, sem excluir funcao/arquivo.
   Dentro de iframe (Torre no Mapa, ambiente na Torre) o topo ja tem o CG:
   aqui dentro a UI do CG/voz fica escondida. Aberto direto, fica um de cada.
   Painel antigo "GESTOS ATIVOS" / botao "Desativar" duplicando o CG: some. */
(function(){
"use strict";
if(window.__korvilUiUnica)return;window.__korvilUiUnica=true;
var emIframe=false;try{emIframe=window.top!==window;}catch(e){emIframe=true;}
function estilo(){
 if(document.getElementById("korvil-ui-unica"))return;
 var s=document.createElement("style");s.id="korvil-ui-unica";
 s.textContent=[
  "#korvil-cg-status{max-width:min(260px,72vw)!important;white-space:pre-line!important;word-break:break-word!important;overflow-wrap:anywhere!important;box-sizing:border-box!important}",
  "#korvil-cg-btn{max-width:72vw!important;white-space:normal!important;box-sizing:border-box!important}",
  "[data-korvil-duplicado='1']{display:none!important}"
 ].join("\n");
 (document.head||document.documentElement).appendChild(s);
}
function esconder(el){if(!el)return;el.setAttribute("data-korvil-duplicado","1");el.setAttribute("aria-hidden","true");}
function mostrar(el){if(!el)return;el.removeAttribute("data-korvil-duplicado");el.removeAttribute("aria-hidden");}
function todos(sel){return Array.prototype.slice.call(document.querySelectorAll(sel));}
function umDeCada(sel){
 var els=todos(sel);
 els.forEach(function(el,i){
  if(emIframe||i>0)esconder(el);else mostrar(el);
 });
 return els.length;
}
function previaUnica(){
 var videos=todos("video").filter(function(v){
  return v.style&&v.style.position==="fixed";
 });
 videos.forEach(function(v,i){
  if(emIframe||i>0){esconder(v);return;}
  mostrar(v);
  v.style.width="min(150px,38vw)";v.style.maxHeight="28dvh";v.style.objectFit="cover";
 });
 return videos.length;
}
function legadoDuplicado(){
 /* painel/botao antigo que repete o CG (GESTOS ATIVOS + Desativar) fora do menu */
 todos("button,div").forEach(function(el){
  if(el.id==="korvil-cg-btn"||el.id==="korvil-cg-status")return;
  if(el.closest&&el.closest("#sideMenu,#envMenu,#menu,#korvilMenu,#korvil-chat"))return;
  var t=(el.textContent||"").trim();
  if(t.length>60)return;
  var fixo=el.style&&(el.style.position==="fixed"||el.style.position==="absolute");
  if(fixo&&(/gestos ativos/i.test(t)||/^desativar$/i.test(t)))esconder(el);
 });
}
function aplicar(){
 estilo();
 umDeCada("#korvil-cg-btn");
 umDeCada("#korvil-cg-status");
 umDeCada("#korvil-cg-ponteiros");
 umDeCada("#korvil-voz-icone");
 umDeCada("#korvil-chat");
 previaUnica();
 legadoDuplicado();
}
window.KORVIL_UI_UNICA={aplicar:aplicar,emIframe:emIframe};
var agendado=false;
function agendar(){
 if(agendado)return;agendado=true;
 setTimeout(function(){agendado=false;aplicar();},60);
}
function ligar(){
 aplicar();
 if(window.MutationObserver&&document.body){
  new MutationObserver(agendar).observe(document.body,{childList:true,subtree:true});
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ligar);
else ligar();
})();
