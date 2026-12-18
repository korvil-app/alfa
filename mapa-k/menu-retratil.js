/* Menu lateral retratil KORVIL: seta na borda esquerda abre (desliza p/ direita) e recolhe (desliza p/ esquerda). */
(function(){
function ligar(menu){
 if(!menu||menu.dataset.retratil)return; menu.dataset.retratil='1';
 var aberto=true;
 menu.style.transition=(menu.style.transition?menu.style.transition+',':'')+'transform .35s ease,margin-left .35s ease,opacity .35s ease';
 var seta=document.createElement('button');
 seta.type='button'; seta.textContent='\u2039'; seta.title='Mostrar/esconder menu'; seta.setAttribute('aria-label','Mostrar ou esconder o menu lateral');
 seta.style.cssText='position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:999;width:22px;height:64px;padding:0;border:1px solid rgba(0,162,255,.7);border-left:none;border-radius:0 10px 10px 0;background:rgba(5,5,18,.72);color:#8fd0ff;font-size:20px;line-height:1;cursor:pointer;backdrop-filter:blur(6px)';
 document.body.appendChild(seta);
 function aplicar(){
   if(aberto){menu.style.transform=menu.dataset.transformOriginal||'';menu.style.marginLeft='';menu.style.opacity='';menu.style.pointerEvents='';seta.textContent='\u2039';}
   else{
     var w=menu.offsetWidth||300;
     if(getComputedStyle(menu).position==='fixed'||getComputedStyle(menu).position==='absolute'){menu.style.transform='translateX(calc(-100% - 24px))';}
     else{menu.style.marginLeft=(-w-14)+'px';menu.style.transform='translateX(-14px)';}
     menu.style.opacity='0';menu.style.pointerEvents='none';seta.textContent='\u203a';
   }
   seta.setAttribute('aria-expanded',aberto?'true':'false');
 }
 menu.dataset.transformOriginal=menu.style.transform||'';
 seta.addEventListener('click',function(){aberto=!aberto;aplicar();});
 aplicar();
}
function init(){['menu','sideMenu','envMenu'].forEach(function(id){ligar(document.getElementById(id));});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
