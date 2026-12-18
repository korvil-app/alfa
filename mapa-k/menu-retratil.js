/* KORVIL visao limpa + menu lateral retratil.
   Seta na borda esquerda abre (desliza p/ direita) e recolhe (desliza p/ esquerda).
   Textos/mensagens fixos sobre a animacao somem; comandos, copiar codigo e
   baixar arquivo ficam dentro do menu lateral esquerdo, so aparecem ao clicar. */
(function(){
function el(id){return document.getElementById(id);}
function estilo(){
 if(el('korvil-visao-limpa'))return;
 var s=document.createElement('style');s.id='korvil-visao-limpa';
 s.textContent=[
  '#title,#hint,.envHint{display:none!important}',
  '#sideMenu{top:max(14px,env(safe-area-inset-top))!important;width:min(340px,90vw)!important;max-height:calc(100dvh - 28px);overflow-y:auto;overflow-x:hidden;scrollbar-width:thin}',
  '#sideMenu .elevFloor .name,#sideMenu .roomBtn{white-space:normal!important;word-break:break-word;line-height:1.25}',
  '#sideMenu #elevPanel,#sideMenu #estrPanel,#sideMenu #editPanel{overflow-x:hidden}',
  '#sideMenu #actions,#sideMenu #controls,#sideMenu #legend{position:static!important;transform:none!important;width:100%!important;max-width:none!important;margin-top:8px}',
  '#sideMenu #actions{display:flex;gap:6px}#sideMenu #actions button{flex:1}',
  '#sideMenu #controls{display:flex;flex-wrap:wrap;justify-content:flex-start}',
  '#sideMenu #legend{max-height:38dvh;overflow-y:auto}',
  '#sideMenu .korvil-abas{position:static!important;transform:none!important;margin:0 0 8px;justify-content:center}',
  '#sideMenu .korvil-abas button{flex:1;padding:9px 4px!important;font-size:12.5px;white-space:normal;line-height:1.2}',
  '#envMenu{width:min(340px,90vw)!important;max-height:calc(100dvh - 20px);overflow-y:auto;overflow-x:hidden;scrollbar-width:thin}',
  '#envMenu #views,#envMenu #items{position:static!important;transform:none!important;width:100%!important;max-width:none!important;display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:0;background:none;border:none;box-shadow:none;backdrop-filter:none}',
  '#envMenu #items .cap{display:none}',
  '#info{opacity:0;pointer-events:none;transition:opacity .4s}',
  '#info.korvil-mostrar{opacity:1}',
  '.korvil-menu-extra{display:flex;flex-direction:column;gap:6px;margin-top:8px}',
  '.korvil-menu-extra>button{width:100%;text-align:left}',
  '.korvil-comandos{display:none;font-size:13.5px;line-height:1.45;font-weight:600;color:#bae6fd;background:rgba(2,8,20,.72);border:1px solid rgba(56,189,248,.4);border-radius:12px;padding:10px 12px}',
  '.korvil-comandos.aberto{display:block}',
  '.korvil-comandos b{color:#fff}',
  '.korvil-comandos ul{margin:0;padding-left:17px}',
  '.korvil-filebtns{display:grid;grid-template-columns:1fr 1fr;gap:6px}'
 ].join('\n');
 document.head.appendChild(s);
}
function comandosHTML(){
 var itens=[
  '<b>Arrastar</b> gira a cena · <b>pinça / scroll</b> aproxima e afasta',
  '<b>Seta na borda esquerda</b> mostra e esconde este menu',
  '<b>Ícone da IA</b> no canto inferior direito abre o chat dela'
 ];
 if(el('legend'))itens.push('<b>Andares</b> neste menu destacam o andar na torre');
 if(el('abaExt'))itens.push('<b>Estrutura EXTERNA / INTERNA</b> neste menu: fora do andar ou dentro, pela recepção');
 if(el('btnElevator'))itens.push('<b>EDITAR / ELEVADOR</b> neste menu: montar a torre e ir aos andares, salas e ambientes');
 if(el('views'))itens.push('<b>Vistas</b> neste menu: de cima, frente, direita, costas, esquerda e primeira pessoa');
 if(el('gestureBtn'))itens.push('<b>Gestos</b>: ativar neste menu e movimentar os hologramas da mesa');
 itens.push('<b>Voz e gestos (CV/CG)</b>: falar ou gesticular comanda a tela, ex. “girar”, “parar”, “aumentar”, “abrir chat”, “mostrar comandos”');
 return '<ul><li>'+itens.join('</li><li>')+'</li></ul>';
}
function codigoDaPagina(){
 return fetch(location.href).then(function(r){return r.text();});
}
function extraNoMenu(menu){
 if(menu.querySelector('.korvil-menu-extra'))return;
 var box=document.createElement('div');box.className='korvil-menu-extra';
 var btn=document.createElement('button');btn.type='button';btn.textContent='⌘ Ver comandos';
 btn.setAttribute('aria-expanded','false');
 var painel=document.createElement('div');painel.className='korvil-comandos';
 painel.innerHTML=comandosHTML();
 btn.addEventListener('click',function(){
   var aberto=painel.classList.toggle('aberto');
   btn.setAttribute('aria-expanded',aberto?'true':'false');
   btn.textContent=aberto?'⌘ Esconder comandos':'⌘ Ver comandos';
 });
 box.appendChild(btn);box.appendChild(painel);
 var temCopia=!!menu.querySelector('#btnCopy,#copyBtn');
 var temBaixar=!!menu.querySelector('#btnDown,#downloadBtn');
 if(!temCopia||!temBaixar){
   var linha=document.createElement('div');linha.className='korvil-filebtns';
   if(!temCopia){
     var bc=document.createElement('button');bc.type='button';bc.textContent='⧉ Copiar código';
     bc.addEventListener('click',function(){
       codigoDaPagina().then(function(t){return navigator.clipboard.writeText(t);})
       .then(function(){bc.textContent='✓ Copiado';setTimeout(function(){bc.textContent='⧉ Copiar código';},2000);})
       .catch(function(){bc.textContent='Não copiou aqui';});
     });
     linha.appendChild(bc);
   }
   if(!temBaixar){
     var bd=document.createElement('button');bd.type='button';bd.textContent='⬇ Baixar arquivo';
     bd.addEventListener('click',function(){
       codigoDaPagina().then(function(t){
         var a=document.createElement('a');
         a.href=URL.createObjectURL(new Blob([t],{type:'text/html'}));
         a.download=(location.pathname.split('/').filter(Boolean).pop()||'index')+'.html';
         document.body.appendChild(a);a.click();a.remove();
         setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
       }).catch(function(){bd.textContent='Não baixou aqui';});
     });
     linha.appendChild(bd);
   }
   box.appendChild(linha);
 }
 menu.appendChild(box);
}
function reorganizar(menu){
 var btnEdit=el('btnEdit'),editPanel=el('editPanel'),btnElevator=el('btnElevator');
 if(btnEdit&&btnElevator&&menu.contains(btnEdit)&&menu.contains(btnElevator)){
   menu.insertBefore(btnEdit,btnElevator);
   if(editPanel)menu.insertBefore(editPanel,btnElevator);
 }
 /* abas EXTERNA/INTERNA da torre: dentro do menu, no topo dele */
 var aba=el('abaExt');
 if(aba&&aba.parentNode&&!menu.contains(aba)){
   aba.parentNode.classList.add('korvil-abas');
   menu.insertBefore(aba.parentNode,menu.firstChild);
 }
 ['actions','controls','legend','views','items'].forEach(function(id){
   var n=el(id);if(n&&!menu.contains(n))menu.appendChild(n);
 });
 var info=el('info');
 if(info&&!info.dataset.korvilTemp){
   info.dataset.korvilTemp='1';var t=null,primeiro=true;
   new MutationObserver(function(){
     if(primeiro){primeiro=false;return;}
     info.classList.add('korvil-mostrar');
     clearTimeout(t);t=setTimeout(function(){info.classList.remove('korvil-mostrar');},4500);
   }).observe(info,{childList:true,subtree:true,characterData:true});
 }
}
function ligar(menu){
 if(!menu||menu.dataset.retratil)return;menu.dataset.retratil='1';
 estilo();reorganizar(menu);extraNoMenu(menu);
 var aberto=true;
 menu.style.transition=(menu.style.transition?menu.style.transition+',':'')+'transform .35s ease,margin-left .35s ease,opacity .35s ease';
 var seta=document.createElement('button');
 seta.type='button';seta.className='korvil-seta'+(menu.id==='menu'?' korvil-seta-mapa':'');seta.textContent='‹';seta.title='Mostrar/esconder menu';seta.setAttribute('aria-label','Mostrar ou esconder o menu lateral');
 seta.style.cssText='position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:99999;width:26px;height:72px;padding:0;border:1px solid rgba(0,162,255,.7);border-left:none;border-radius:0 10px 10px 0;background:rgba(5,5,18,.72);color:#8fd0ff;font-size:20px;line-height:1;cursor:pointer;backdrop-filter:blur(6px);pointer-events:auto;touch-action:manipulation';
 document.body.appendChild(seta);
 function aplicar(){
   if(aberto){
     /* forca visivel: so limpar o inline nao basta, o @media do Mapa K
        mantem o aside em translateX(-105%) e o menu nunca voltava */
     menu.style.transform=menu.dataset.transformOriginal||'translateX(0)';
     menu.style.marginLeft='0px';menu.style.opacity='1';
     menu.style.pointerEvents='auto';menu.style.visibility='visible';
     menu.classList.add('aberto');seta.textContent='‹';
   }else{
     var w=menu.offsetWidth||300;
     if(getComputedStyle(menu).position==='fixed'||getComputedStyle(menu).position==='absolute'){menu.style.transform='translateX(calc(-100% - 24px))';menu.style.marginLeft='0px';}
     else{menu.style.marginLeft=(-w-14)+'px';menu.style.transform='translateX(-14px)';}
     menu.style.opacity='0';menu.style.pointerEvents='none';
     menu.classList.remove('aberto');seta.textContent='›';
   }
   seta.setAttribute('aria-expanded',aberto?'true':'false');
 }
 menu.dataset.transformOriginal=menu.style.transform||'';
 function alternar(){aberto=!aberto;aplicar();}
 menu._korvilFechar=function(){if(aberto)alternar();};
 menu._korvilAbrir=function(){if(!aberto)alternar();};
 seta.addEventListener('pointerdown',function(e){e.stopPropagation();});
 seta.addEventListener('click',function(e){e.stopPropagation();alternar();});
 /* Mapa K: o botao ☰ Menu da barra do topo alterna o mesmo menu, junto com a seta */
 var btnMenu=el('btnMenu');
 if(btnMenu&&menu.id==='menu'){
   btnMenu.onclick=function(){alternar();};
   /* tela estreita: escolher um item recolhe o menu, como era antes */
   menu.querySelectorAll('.mi').forEach(function(b){
     b.addEventListener('click',function(){
       if(window.innerWidth<=760&&aberto){aberto=false;aplicar();}
     });
   });
 }
 aplicar();
}
function init(){['sideMenu','envMenu'].forEach(function(id){ligar(el(id));});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* UI unica no Mapa K e na Torre K: 1 botao CG, 1 previa, 1 status.
   Dentro de iframe o topo ja tem; aqui dentro nao duplica (ui-unica.js). */
(function(){
 if(window.__korvilUiUnica)return;
 var atual=document.currentScript;
 var base=atual&&atual.src?atual.src.replace(/[^/]*$/,""):"";
 var s=document.createElement("script");s.src=base+"ui-unica.js";
 document.head.appendChild(s);
})();
