/* Ambiente 3D leve KORVIL - motor compartilhado (Mapa K / Torre K).
   Cada andar/sala tem seu ambiente.html pequeno na pasta dele chamando este motor.
   Sem biblioteca pesada: projecao 3D propria em canvas, DPR limitado, pausa fora da tela. */
(function(){
var C=window.AMBIENTE||{};var nome=C.nome||'Ambiente',sub=C.sub||'',cor=C.cor||'#00a2ff',tipo=C.tipo||'sala',menu=C.menu||[];
document.title=nome+' - Ambiente 3D - Torre K';
var cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:block;background:#020208;touch-action:none;cursor:grab';
document.body.appendChild(cv);var ctx=cv.getContext('2d');
var W=0,H=0,DPR=1;
function resize(){DPR=Math.min(window.devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);}
addEventListener('resize',resize);resize();
/* titulo temporario: aparece e some, clique mostra de novo */
var tit=document.createElement('div');
tit.style.cssText='position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:5;text-align:center;color:#fff;font-family:Arial,sans-serif;pointer-events:none;transition:opacity .8s;text-shadow:0 0 16px '+cor;
tit.innerHTML='<div style="font-size:clamp(18px,3vw,30px);font-weight:900;letter-spacing:2px">'+nome+'</div><div style="color:#8fd0ff;font-size:13px;margin-top:4px">'+sub+'</div>';
document.body.appendChild(tit);var titT=null;
function mostrarTitulo(){tit.style.opacity='1';clearTimeout(titT);titT=setTimeout(function(){tit.style.opacity='0'},4000);}
mostrarTitulo();
/* menu lateral esquerdo dos ambientes */
if(menu.length){
 var nav=document.createElement('nav');
 nav.style.cssText='position:fixed;left:12px;top:50%;transform:translateY(-50%);z-index:6;display:flex;flex-direction:column;gap:6px;max-height:86vh;overflow-y:auto;font-family:Arial,sans-serif;transition:opacity .8s';
 menu.forEach(function(m){
  var a=document.createElement('a');a.textContent=m[0];a.href=m[1];
  var ativo=m[0]===nome;
  a.style.cssText='color:#fff;text-decoration:none;font-size:13px;font-weight:'+(ativo?'900':'600')+';background:'+(ativo?cor:'#050512cc')+';border:1px solid '+cor+';border-radius:10px;padding:9px 12px;white-space:nowrap';
  nav.appendChild(a);
 });
 /* visao limpa: comandos/copiar/baixar dentro do menu, so ao clicar */
 var btnCmd=document.createElement('button');btnCmd.type='button';btnCmd.textContent='\u2318 Ver comandos';
 btnCmd.style.cssText='color:#fff;font-size:13px;font-weight:700;background:#050512cc;border:1px solid '+cor+';border-radius:10px;padding:9px 12px;text-align:left;cursor:pointer';
 var painelCmd=document.createElement('div');
 painelCmd.style.cssText='display:none;color:#bae6fd;font-size:12.5px;line-height:1.45;font-weight:600;background:rgba(2,8,20,.85);border:1px solid '+cor+';border-radius:10px;padding:9px 11px;max-width:230px';
 painelCmd.innerHTML='Arrastar gira a cena. Pin\u00e7a / scroll aproxima e afasta.<br>Seta na borda esquerda mostra e esconde este menu.<br>\u00cdcone da IA no canto inferior direito abre o chat dela.<br>Voz e gestos (CV/CG) comandam a tela: \u201cgirar\u201d, \u201cparar\u201d, \u201caumentar\u201d, \u201cabrir chat\u201d.';
 btnCmd.addEventListener('click',function(){var ab=painelCmd.style.display!=='block';painelCmd.style.display=ab?'block':'none';btnCmd.textContent=ab?'\u2318 Esconder comandos':'\u2318 Ver comandos';});
 nav.appendChild(btnCmd);nav.appendChild(painelCmd);
 function codigo(){return fetch(location.href).then(function(r){return r.text();});}
 [['\u29c9 Copiar c\u00f3digo',function(b){codigo().then(function(t){return navigator.clipboard.writeText(t);}).then(function(){b.textContent='\u2713 Copiado';setTimeout(function(){b.textContent='\u29c9 Copiar c\u00f3digo';},2000);}).catch(function(){b.textContent='N\u00e3o copiou aqui';});}],
  ['\u2b07 Baixar arquivo',function(b){codigo().then(function(t){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/html'}));a.download=(location.pathname.split('/').filter(Boolean).pop()||'ambiente')+'.html';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href);},4000);}).catch(function(){b.textContent='N\u00e3o baixou aqui';});}]]
 .forEach(function(par){var b=document.createElement('button');b.type='button';b.textContent=par[0];b.style.cssText=btnCmd.style.cssText;b.addEventListener('click',function(){par[1](b);});nav.appendChild(b);});
 document.body.appendChild(nav);
 nav.style.transition='transform .35s ease,opacity .35s ease';
 var seta=document.createElement('button');seta.type='button';seta.textContent='\u2039';seta.title='Mostrar/esconder menu';seta.setAttribute('aria-label','Mostrar ou esconder o menu de ambientes');
 seta.style.cssText='position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:999;width:22px;height:64px;padding:0;border:1px solid '+cor+';border-left:none;border-radius:0 10px 10px 0;background:rgba(5,5,18,.72);color:#8fd0ff;font-size:20px;line-height:1;cursor:pointer';
 document.body.appendChild(seta);
 var navAberto=true;
 seta.addEventListener('click',function(){navAberto=!navAberto;nav.style.transform=navAberto?'translateY(-50%)':'translate(-120%,-50%)';nav.style.opacity=navAberto?'1':'0';nav.style.pointerEvents=navAberto?'':'none';seta.textContent=navAberto?'\u2039':'\u203a';});
 var navT=setTimeout(function(){if(navAberto)nav.style.opacity='.25'},6000);
 nav.addEventListener('pointerenter',function(){nav.style.opacity='1';clearTimeout(navT);});
 nav.addEventListener('pointerleave',function(){navT=setTimeout(function(){if(navAberto)nav.style.opacity='.25'},4000);});
}
var yaw=0.0,pitch=0.32,zoom=1,auto=true,drag=null;
cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};auto=false;mostrarTitulo();cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',function(e){if(!drag)return;yaw+=(e.clientX-drag.x)*0.008;pitch=Math.max(0.05,Math.min(1.1,pitch+(e.clientY-drag.y)*0.005));drag={x:e.clientX,y:e.clientY};});
cv.addEventListener('pointerup',function(){drag=null;setTimeout(function(){auto=true},5000);});
cv.addEventListener('wheel',function(e){e.preventDefault();zoom=Math.max(.6,Math.min(1.8,zoom*(e.deltaY<0?1.08:.93)));},{passive:false});
function proj(p){
 var x=p[0],y=p[1],z=p[2];
 var cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 var X=x*cy-z*sy, Z=x*sy+z*cy, Y=y*cp-Z*sp, D=Z*cp+y*sp+26;
 var s=Math.min(W,H)*0.052*zoom*26/Math.max(8,D);
 return [W/2+X*s,H*0.56-Y*s,s,D];
}
function linha(a,b,style,larg){var A=proj(a),B=proj(b);ctx.strokeStyle=style;ctx.lineWidth=larg||1.4;ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.stroke();}
function poligono(pts,fill,stroke){ctx.beginPath();pts.forEach(function(p,i){var P=proj(p);i?ctx.lineTo(P[0],P[1]):ctx.moveTo(P[0],P[1]);});ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.stroke();}}
function hexA(a){return cor+a;}
var t0=performance.now();
function frame(now){
 requestAnimationFrame(frame);
 if(document.hidden)return;
 var t=(now-t0)/1000; if(auto)yaw+=0.0016;
 ctx.clearRect(0,0,W,H);
 var g=ctx.createRadialGradient(W/2,H*0.45,40,W/2,H*0.5,Math.max(W,H)*0.75);
 g.addColorStop(0,'#0a1030');g.addColorStop(1,'#020208');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 var L=10,A=6.2; /* sala: largura L, altura A */
 /* piso e teto */
 poligono([[-L,0,-L],[L,0,-L],[L,0,L],[-L,0,L]],'rgba(10,16,48,.85)',hexA('88'));
 poligono([[-L,A,-L],[L,A,-L],[L,A,L],[-L,A,L]],'rgba(6,8,28,.55)',hexA('44'));
 /* parede do fundo e laterais */
 poligono([[-L,0,-L],[L,0,-L],[L,A,-L],[-L,A,-L]],'rgba(8,12,40,.9)',hexA('aa'));
 poligono([[-L,0,-L],[-L,0,L],[-L,A,L],[-L,A,-L]],'rgba(6,10,34,.75)',hexA('66'));
 poligono([[L,0,-L],[L,0,L],[L,A,L],[L,A,-L]],'rgba(6,10,34,.75)',hexA('66'));
 /* grade do piso */
 for(var i=-L;i<=L;i+=2){linha([i,0.02,-L],[i,0.02,L],hexA('33'),1);linha([-L,0.02,i],[L,0.02,i],hexA('33'),1);}
 /* monitores largos na parede do fundo */
 for(var m=0;m<3;m++){
  var x0=-7.5+m*5.2,x1=x0+4.4,y0=3.1,y1=5.4;
  poligono([[x0,y0,-L+0.15],[x1,y0,-L+0.15],[x1,y1,-L+0.15],[x0,y1,-L+0.15]],'rgba(0,30,60,.92)',cor);
  ctx.beginPath();
  for(var k=0;k<=8;k++){var px=x0+0.3+k*(x1-x0-0.6)/8,py=y0+0.6+((Math.sin(t*1.6+k*1.3+m*2)+1)/2)*1.4;var P=proj([px,py,-L+0.2]);k?ctx.lineTo(P[0],P[1]):ctx.moveTo(P[0],P[1]);}
  ctx.strokeStyle='#7df9ff';ctx.lineWidth=1.6;ctx.stroke();
 }
 /* mesa holografica circular no centro (ou balcao na recepcao) */
 var mesaY=tipo==='garagem'||tipo==='heliponto'?0.25:1.15,R=tipo==='heliponto'?6.5:3.4,seg=40,anel=[];
 for(var s2=0;s2<seg;s2++){var a=s2/seg*Math.PI*2;anel.push([Math.cos(a)*R,mesaY,Math.sin(a)*R]);}
 poligono(anel,'rgba(0,40,80,.55)',cor);
 for(var s3=0;s3<seg;s3+=4){var a3=s3/seg*Math.PI*2;linha([Math.cos(a3)*R,0,Math.sin(a3)*R],[Math.cos(a3)*R,mesaY,Math.sin(a3)*R],hexA('55'),1);}
 /* octaedro holografico girando sobre a mesa */
 var cy2=mesaY+2.1+Math.sin(t*1.4)*0.18,rr=1.25,rot=t*0.9,verts=[[0,cy2+rr*1.35,0],[0,cy2-rr*1.35,0]];
 for(var v=0;v<4;v++){var av=rot+v*Math.PI/2;verts.push([Math.cos(av)*rr,cy2,Math.sin(av)*rr]);}
 var faces=[[0,2,3],[0,3,4],[0,4,5],[0,5,2],[1,3,2],[1,4,3],[1,5,4],[1,2,5]];
 faces.forEach(function(f){poligono([verts[f[0]],verts[f[1]],verts[f[2]]],'rgba(0,180,255,.16)',cor);});
 /* feixe da mesa ao holograma */
 linha([0,mesaY,0],[0,cy2-rr*1.3,0],hexA('99'),2);
 /* paineis flutuantes ao redor */
 for(var p2=0;p2<4;p2++){
  var ap=t*0.35+p2*Math.PI/2,px2=Math.cos(ap)*5.6,pz2=Math.sin(ap)*5.6,py2=3.4+Math.sin(t+p2)*0.25;
  poligono([[px2-1.1,py2-0.75,pz2],[px2+1.1,py2-0.75,pz2],[px2+1.1,py2+0.75,pz2],[px2-1.1,py2+0.75,pz2]],'rgba(0,50,100,.35)',hexA('bb'));
 }
 /* particulas leves */
 ctx.fillStyle=hexA('aa');
 for(var q=0;q<36;q++){var qx=Math.sin(q*12.9898)*9,qz=Math.cos(q*7.233)*9,qy=0.4+((q*0.37+t*0.25)%5.4);var QP=proj([qx,qy,qz]);ctx.fillRect(QP[0],QP[1],2,2);}
}
requestAnimationFrame(frame);
})();
