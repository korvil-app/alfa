/* KORVIL - loader leve dos ambientes FISICOS animados (repo do Alfa).
   Cada ambiente.html (118) continua igual: configuracao + three.min.js +
   este arquivo. Aqui so baixa o que o ambiente aberto usa:
   ui-unica (1 botao CG/1 previa/1 status) + nucleo do motor + o arquivo
   de cena do tipo dele (lazy load). Codigos de animacao organizados como
   da dona K-EDITOR; por enquanto tudo mora so aqui no repo do Alfa.
   Motor completo anterior preservado: animacao/ambiente-fisico-completo-v1.js */
(function(){
"use strict";
if(window.__korvilAmbienteLoader)return;window.__korvilAmbienteLoader=true;
var script=document.currentScript;
var base=script&&script.src?script.src.replace(/[^/]*$/,""):"";
var tipo=(window.AMBIENTE&&window.AMBIENTE.tipo)||"sala";
var CENA_POR_TIPO={
 recepcao:"cenas-recepcao.js",terreo:"cenas-recepcao.js",
 espera:"cenas-setores.js",tecnologia:"cenas-setores.js",financas:"cenas-setores.js",
 negocios:"cenas-setores.js",agencia:"cenas-setores.js",cursos:"cenas-setores.js",
 aula:"cenas-setores.js",bancada:"cenas-setores.js",consultoria:"cenas-setores.js",
 parcerias:"cenas-setores.js",eletricista:"cenas-setores.js",limpeza:"cenas-setores.js",
 piscineiro:"cenas-setores.js",
 saude:"cenas-saude-beleza.js",beleza:"cenas-saude-beleza.js",alma:"cenas-saude-beleza.js",
 terapia:"cenas-saude-beleza.js",massoterapia:"cenas-saude-beleza.js",
 fisioterapia:"cenas-saude-beleza.js",dentista:"cenas-saude-beleza.js",
 cabeleireiro:"cenas-saude-beleza.js",barbearia:"cenas-saude-beleza.js",
 manicure:"cenas-saude-beleza.js",estetica:"cenas-saude-beleza.js",
 academia:"cenas-academia.js",avaliacao:"cenas-academia.js",
 morada:"cenas-morada.js",descanso:"cenas-morada.js",heliponto:"cenas-morada.js",
 garagem:"cenas-morada.js",laboratorio:"cenas-morada.js",
 ia:"cenas-ia.js",mesa:"cenas-ia.js",subias:"cenas-ia.js"
 /* sala/central/atendimento/servicos: cena padrao ja vem no nucleo, sem baixar cena */
};
function carregar(src,pronto){
 var s=document.createElement("script");s.src=src;
 s.onload=function(){pronto(true);};
 s.onerror=function(){pronto(false);};
 document.head.appendChild(s);
}
carregar(base+"../ui-unica.js",function(){
 carregar(base+"animacao/nucleo.js",function(ok){
  if(!ok||!window.__KORVIL_ANIM)return;
  var cena=CENA_POR_TIPO[tipo];
  if(!cena){window.__KORVIL_ANIM.iniciar();return;}
  carregar(base+"animacao/"+cena,function(){
   /* se a cena falhar, iniciar() usa a cena padrao leve do nucleo */
   window.__KORVIL_ANIM.iniciar();
  });
 });
});
})();
