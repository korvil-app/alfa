/* KORVIL - NUCLEO LEVE de animacao dos ambientes FISICOS (ESTRUTUARIO fisico,
   repo do Alfa por enquanto; codigos de animacao organizados como da dona
   K-EDITOR, criativo/video). Carrega SO o nucleo + o arquivo de cena do tipo
   aberto (animacao/cenas-*.js, lazy load pelo loader ambiente-fisico.js).
   Motor completo anterior preservado em ambiente-fisico-completo-v1.js.
   Escala real: 1 unidade = 1 metro. Torre 36x36 m, pe-direito 4,4 m, pessoa 1,75 m.
   Visao limpa: sem texto fixo sobre a animacao; menu lateral esquerdo no topo
   aparece ao abrir e a seta lateral mostra/esconde quando quiser. */
(function(){
"use strict";
var C=window.AMBIENTE||{},nome=C.nome||"Ambiente",sub=C.sub||"",corCss=C.cor||"#00a2ff";
var tipo=C.tipo||"sala",menuItens=C.menu||[],itens=C.itens||[];
document.title=nome+" - Ambiente Fisico 3D - Torre K";
if(!window.THREE){document.body.innerHTML='<p style="color:#fff;font-family:Arial;padding:24px">Biblioteca 3D nao carregou. Recarregue a pagina.</p>';return;}
var COR=new THREE.Color(corCss);
var canvas=document.createElement("canvas");
canvas.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:block;background:#01020a;touch-action:none;cursor:grab";
document.body.appendChild(canvas);
var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true});
var DPR=Math.min(window.devicePixelRatio||1,(window.innerWidth<760||(navigator.hardwareConcurrency||8)<=4)?1.25:1.5);
renderer.setPixelRatio(DPR);
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
if("outputColorSpace" in renderer)renderer.outputColorSpace=THREE.SRGBColorSpace;
var scene=new THREE.Scene();scene.background=new THREE.Color(0x01020a);
scene.fog=new THREE.Fog(0x01020a,60,150);
var camera=new THREE.PerspectiveCamera(58,1,0.1,320);
scene.add(new THREE.HemisphereLight(0x93c5fd,0x02040c,0.9));
var key=new THREE.DirectionalLight(0xdbeafe,1.15);key.position.set(18,28,22);scene.add(key);
[[0,4,6],[0,4,-6]].forEach(function(p){
 var l=new THREE.PointLight(COR.getHex(),42,36,1.8);l.position.set(p[0],p[1],p[2]);scene.add(l);});

var _matCache={},_geoCache={},_texCache={};
function std(c,r,m,x){var o={color:c,roughness:r==null?0.55:r,metalness:m==null?0.3:m};
 if(x)for(var k in x)o[k]=x[k];var chave='s'+JSON.stringify(o);
 return _matCache[chave]||(_matCache[chave]=new THREE.MeshStandardMaterial(o));}
function neon(c,op){var chave='n'+c+'/'+(op==null?1:op);
 return _matCache[chave]||(_matCache[chave]=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?1:op}));}
function geo(chave,criar){return _geoCache[chave]||(_geoCache[chave]=criar());}
var MAT={black:std(0x04040c,0.35,0.55),wall:std(0x0a1024,0.65,0.25),floor:std(0x05070f,0.32,0.6),
 carpet:std(0x0a1a38,0.9,0.05),desk:std(0x0b1e3a,0.3,0.5),chrome:std(0xb8c7dd,0.25,0.85),
 white:std(0xe8eef7,0.6,0.05),cream:std(0xf3ead2,0.85,0),green:std(0x065f46,0.8,0.05),
 glass:std(COR.getHex(),0.12,0.2,{transparent:true,opacity:0.22,depthWrite:false}),
 cor:std(COR.getHex(),0.4,0.4),neon:neon(COR.getHex()),neonSoft:neon(COR.getHex(),0.55)};
function box(w,h,d,mat,x,y,z,p){var m=new THREE.Mesh(geo("b"+w+"/"+h+"/"+d,function(){return new THREE.BoxGeometry(w,h,d);}),mat);
 m.position.set(x||0,y||0,z||0);(p||scene).add(m);return m;}
function cyl(rt,rb,h,mat,x,y,z,p,seg){var m=new THREE.Mesh(geo("c"+rt+"/"+rb+"/"+h+"/"+(seg||14),function(){return new THREE.CylinderGeometry(rt,rb,h,seg||14);}),mat);
 m.position.set(x||0,y||0,z||0);(p||scene).add(m);return m;}
function plane(w,h,mat,x,y,z,p){var m=new THREE.Mesh(geo("p"+w+"/"+h,function(){return new THREE.PlaneGeometry(w,h);}),mat);
 m.position.set(x||0,y||0,z||0);(p||scene).add(m);return m;}
function textTex(lines,w,h){
 var c=document.createElement("canvas");c.width=w||1024;c.height=h||256;var x=c.getContext("2d");
 x.fillStyle="#020a18";x.fillRect(0,0,c.width,c.height);
 x.strokeStyle=corCss;x.lineWidth=8;x.strokeRect(8,8,c.width-16,c.height-16);
 x.textAlign="center";x.textBaseline="middle";
 lines.forEach(function(ln,i){x.font=(ln.b?"800 ":"600 ")+(ln.s||64)+"px Arial,sans-serif";
  x.fillStyle=ln.c||"#e0f2fe";x.fillText(ln.t,c.width/2,c.height*(lines.length===1?0.52:0.3+i*0.4));});
 var t=new THREE.CanvasTexture(c);t.anisotropy=2;
 if("colorSpace" in t)t.colorSpace=THREE.SRGBColorSpace;return t;}
function sign(lines,w,h,x,y,z,ry,p){
 var chave=JSON.stringify(lines);
 var m=new THREE.Mesh(geo("p"+w+"/"+h,function(){return new THREE.PlaneGeometry(w,h);}),
  _matCache["sign"+chave]||(_matCache["sign"+chave]=new THREE.MeshBasicMaterial({map:_texCache[chave]||(_texCache[chave]=textTex(lines))})));
 m.position.set(x,y,z);m.rotation.y=ry||0;(p||scene).add(m);return m;}
var animados=[]; /* funcoes(t,dt) chamadas a cada quadro */
function person(x,z,ry,shirt){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);
 var body=new THREE.Mesh(geo("capsula",function(){return new THREE.CapsuleGeometry(0.21,0.85,3,8);}),std(shirt||0x123a6e,0.8,0.05));
 body.position.y=1.02;g.add(body);
 var head=new THREE.Mesh(geo("cabeca",function(){return new THREE.SphereGeometry(0.145,12,10);}),std(0xd9b48f,0.7,0.02));
 head.position.y=1.62;g.add(head); /* topo ~1,75 m */
 box(0.34,0.05,0.05,MAT.neon,0,1.28,0.2,g);return g;}
function walker(x1,z1,x2,z2,off,shirt){
 var p=person(x1,z1,0,shirt);
 animados.push(function(t){var u=((t*0.045+off)%2),d=u<1?u:2-u,s=d*d*(3-2*d);
  p.position.set(x1+(x2-x1)*s,Math.abs(Math.sin(t*7+off*20))*0.035,z1+(z2-z1)*s);
  var dx=(x2-x1)*(u<1?1:-1),dz=(z2-z1)*(u<1?1:-1);
  if(dx||dz)p.rotation.y=Math.atan2(dx,dz);});return p;}
function chair(x,z,ry,p){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;(p||scene).add(g);
 box(0.52,0.08,0.5,MAT.carpet,0,0.47,0,g);box(0.52,0.62,0.08,MAT.carpet,0,0.82,-0.24,g);
 box(0.07,0.45,0.07,MAT.black,0,0.23,0,g);box(0.5,0.05,0.5,MAT.black,0,0.03,0,g);return g;}
function desk(x,z,ry){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);
 box(1.9,0.08,0.85,MAT.desk,0,0.76,0,g);box(1.7,0.72,0.7,MAT.black,0,0.36,0,g);
 box(0.8,0.5,0.04,MAT.black,0,1.12,-0.2,g);
 plane(0.72,0.43,neon(COR.getHex(),0.8),0,1.12,-0.17,g);
 chair(0,0.85,Math.PI,g);return g;}
function sofa(x,z,ry){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);
 box(2.6,0.45,0.95,MAT.carpet,0,0.42,0,g);box(2.6,0.75,0.24,MAT.carpet,0,0.85,-0.4,g);
 box(0.26,0.65,0.95,MAT.carpet,-1.32,0.6,0,g);box(0.26,0.65,0.95,MAT.carpet,1.32,0.6,0,g);
 box(2.6,0.06,0.06,MAT.neonSoft,0,0.68,0.5,g);return g;}
function counter(x,z,ry,letra){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);
 box(7.2,1.12,0.95,MAT.black,0,0.56,0,g);box(7.5,0.09,1.15,MAT.desk,0,1.17,0,g);
 box(7.2,0.1,0.05,MAT.neon,0,0.92,0.51,g);
 var linhas=[{t:(C.setor||"KORVIL"),s:92,b:1},{t:"RECEPCAO"+(letra?" · ALA "+letra:""),s:54,c:"#7dd3fc"}];
 sign(linhas,3.6,1.0,0,0.58,0.53,0,g);
 [-2.2,0,2.2].forEach(function(mx){
  box(0.95,0.58,0.05,MAT.black,mx,1.55,-0.18,g);
  plane(0.86,0.5,neon(COR.getHex(),0.85),mx,1.55,-0.15,g);
  var p=person(0,0,0,0x0b2a52);p.position.set(0,0,0);g.add(p);p.position.set(mx,0,-0.85);});
 var holo=new THREE.Group();holo.position.set(0,2.75,0);g.add(holo);
 var octa=new THREE.Mesh(new THREE.OctahedronGeometry(0.62),
  std(COR.getHex(),0.15,0.3,{transparent:true,opacity:0.55,emissive:COR.getHex(),emissiveIntensity:0.35}));
 holo.add(octa);
 holo.add(new THREE.LineSegments(new THREE.EdgesGeometry(octa.geometry),
  new THREE.LineBasicMaterial({color:0xe0f2fe})));
 [0.95,1.2].forEach(function(r,i){var tr=new THREE.Mesh(geo("anel"+r,function(){return new THREE.TorusGeometry(r,0.022,8,40);}),
  neon(COR.getHex(),0.9));tr.rotation.x=Math.PI/2+(i?0.35:-0.2);holo.add(tr);});
 animados.push(function(t){holo.rotation.y=t*0.9;holo.position.y=2.75+Math.sin(t*1.6)*0.09;octa.rotation.x=t*0.6;});
 return g;}
function screenWall(x,z,ry,titulo){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);
 box(7.4,2.2,0.14,MAT.black,0,2.55,0,g);
 sign([{t:titulo||nome.toUpperCase(),s:84,b:1},{t:sub||"TORRE KORVIL",s:46,c:"#7dd3fc"}],
  7.1,1.95,0,2.55,0.09,0,g);return g;}
function plant(x,z){
 cyl(0.42,0.34,0.6,MAT.black,x,0.3,z);
 for(var i=0;i<6;i++){var leaf=box(0.07,1.15,0.22,MAT.green,x,1.05,z);
  leaf.rotation.z=(i-2.5)*0.22;leaf.rotation.y=i*1.05;}}
function totem(x,z,ry,texto){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);
 box(1.05,2.3,0.2,MAT.black,0,1.15,0,g);
 sign([{t:texto,s:52,b:1}],0.95,1.9,0,1.28,0.12,0,g);
 box(1.05,0.08,0.24,MAT.neon,0,2.34,0,g);return g;}
function holoTable(x,z,rotulo){
 var g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 cyl(1.7,1.9,0.85,MAT.black,0,0.43,0,g,36);
 var top=cyl(1.75,1.75,0.07,MAT.glass,0,0.9,0,g,36);
 var ring=new THREE.Mesh(geo("anelMesa",function(){return new THREE.TorusGeometry(1.78,0.03,8,40);}),MAT.neon);
 ring.rotation.x=Math.PI/2;ring.position.y=0.94;g.add(ring);
 var core=new THREE.Mesh(new THREE.OctahedronGeometry(0.55),
  std(COR.getHex(),0.15,0.3,{transparent:true,opacity:0.6,emissive:COR.getHex(),emissiveIntensity:0.4}));
 core.position.y=2.0;g.add(core);
 var panels=[];
 for(var i=0;i<4;i++){var p=plane(1.15,0.72,neon(COR.getHex(),0.32),0,2.0,0,g);panels.push(p);}
 animados.push(function(t){core.rotation.y=t*0.9;core.position.y=2.0+Math.sin(t*1.5)*0.1;
  panels.forEach(function(p,i){var a=t*0.35+i*Math.PI/2;
   p.position.set(Math.cos(a)*2.35,2.0+Math.sin(t+i)*0.15,Math.sin(a)*2.35);p.rotation.y=-a+Math.PI/2;});});
 if(rotulo)sign([{t:rotulo,s:64,b:1}],3.4,0.8,0,3.35,-0.4,0,g);
 return g;}
function kombi(x,z,ry){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);
 box(1.9,1.05,4.5,MAT.desk,0,0.95,0,g);box(1.78,0.72,4.2,MAT.glass,0,1.72,0,g);
 box(1.92,0.1,4.52,MAT.neon,0,0.48,0,g);
 [[-0.85,1.45],[0.85,1.45],[-0.85,-1.45],[0.85,-1.45]].forEach(function(p){
  var w=cyl(0.36,0.36,0.24,std(0x050505,0.9,0.1),p[0],0.36,p[1],g,16);w.rotation.z=Math.PI/2;});
 box(1.5,0.22,0.06,neon(0xe0f2fe),0,0.85,2.27,g);return g;}

/* ---------- sala padrao (corte aberto na frente para ver por dentro) ---------- */
var W=18,D=14,H=4.4;
function room(w,d){
 W=w||18;D=d||14;
 var f=plane(W,D,MAT.floor,0,0,0);f.rotation.x=-Math.PI/2;
 var c=plane(W*0.82,D*0.78,MAT.carpet,0,0.012,0);c.rotation.x=-Math.PI/2;
 box(W,H,0.35,MAT.wall,0,H/2,-D/2);box(0.35,H,D,MAT.wall,-W/2,H/2,0);box(0.35,H,D,MAT.wall,W/2,H/2,0);
 box(W,0.09,0.06,MAT.neon,0,H-0.45,-D/2+0.21);
 box(0.06,0.09,D,MAT.neonSoft,-W/2+0.21,H-0.45,0);box(0.06,0.09,D,MAT.neonSoft,W/2-0.21,H-0.45,0);
 /* teto em vigas + cruz de luz (sem fechar a vista) */
 for(var i=-2;i<=2;i++)box(W,0.16,0.3,MAT.black,0,H,i*D/5);
 box(0.5,0.06,D,neon(0xbae6fd,0.95),0,H-0.12,0);box(W,0.06,0.5,neon(0xbae6fd,0.95),0,H-0.12,0);
 /* porta de pessoas 1,05x2,35 na parede do fundo, vidro que abre */
 var dl=box(0.52,2.35,0.06,MAT.glass,-0.27,1.18,-D/2+0.2);
 var dr=box(0.52,2.35,0.06,MAT.glass,0.27,1.18,-D/2+0.2);
 box(1.3,0.12,0.08,MAT.neon,0,2.42,-D/2+0.2);
 animados.push(function(t){var o=(Math.sin(t*0.7)+1)/2*0.34;dl.position.x=-0.27-o;dr.position.x=0.27+o;});
 [[-W/2+1,-D/2+1],[W/2-1,-D/2+1],[-W/2+1,D/2-1],[W/2-1,D/2-1]].forEach(function(p){plant(p[0],p[1]);});
}
function itensTotens(z){
 var lista=itens.length?itens:[nome];
 lista.slice(0,4).forEach(function(txt,i){
  totem(-5.4+i*3.6,z==null?-5.6:z,0,txt);});
}

/* ---------- cenas por tipo fisico ---------- */
var camAlvo=new THREE.Vector3(0,1.6,0),camDist=17,camTheta=0.35,camPhi=1.12;

/* cena padrao leve (sala/central/atendimento/servicos/desconhecido): sem baixar arquivo de cena */
function cenaSala(){
 room(18,14);screenWall(0,-6.55,0);
 desk(-4.5,-2.5,0);desk(0,-2.5,0);desk(4.5,-2.5,0);desk(-4.5,1.8,Math.PI);desk(4.5,1.8,Math.PI);
 sofa(0,4.6,Math.PI);itensTotens(5.9);
 walker(-6,5.5,6,5.5,0.2);person(-4.5,-1.4,Math.PI);person(4.5,3.0,0);
}

var CENAS={central:cenaSala,atendimento:cenaSala,sala:cenaSala,servicos:cenaSala};
/* contexto compartilhado: arquivos de cena so registram a funcao deles aqui,
   sem duplicar motor por pagina */
var A={C:C,nome:nome,sub:sub,corCss:corCss,tipo:tipo,itens:itens,scene:scene,COR:corCss?COR:COR,
 MAT:MAT,animados:animados,std:std,neon:neon,box:box,cyl:cyl,plane:plane,sign:sign,
 person:person,walker:walker,chair:chair,desk:desk,sofa:sofa,counter:counter,
 screenWall:screenWall,plant:plant,totem:totem,holoTable:holoTable,kombi:kombi,
 room:room,itensTotens:itensTotens,H:H,CENAS:CENAS,
 registrar:function(tipos,fn){tipos.forEach(function(t){CENAS[t]=fn;});}};
Object.defineProperty(A,"camDist",{get:function(){return camDist;},set:function(v){camDist=v;}});
Object.defineProperty(A,"camPhi",{get:function(){return camPhi;},set:function(v){camPhi=v;}});
Object.defineProperty(A,"camTheta",{get:function(){return camTheta;},set:function(v){camTheta=v;}});
Object.defineProperty(A,"W",{get:function(){return W;},set:function(v){W=v;}});
Object.defineProperty(A,"D",{get:function(){return D;},set:function(v){D=v;}});
window.__KORVIL_ANIM=A;
A.iniciar=function(){
 if(tipo==="recepcao"&&C.andar&&CENAS.recepcaoAndar)CENAS.recepcaoAndar();
 else (CENAS[tipo]||cenaSala)();
 var _obj=0,_luz=0,_mesh=0;
 scene.traverse(function(o){_obj++;if(o.isLight)_luz++;if(o.isMesh)_mesh++;});
 window.__KORVIL_ANIM_STATS={objetos:_obj,luzes:_luz,malhas:_mesh,
  geometrias:Object.keys(_geoCache).length,materiais:Object.keys(_matCache).length};
/* ---------- menu lateral esquerdo do topo + seta (visao limpa) ---------- */
var style=document.createElement("style");
style.textContent=
 "#korvilMenu{position:fixed;left:12px;top:12px;z-index:30;width:min(272px,84vw);max-height:calc(100dvh - 24px);"+
 "overflow-y:auto;background:rgba(2,6,20,.94);border:1px solid "+corCss+";border-radius:14px;color:#e0f2fe;"+
 "font-family:Arial,sans-serif;padding:14px;transition:transform .35s ease,opacity .35s ease}"+
 "#korvilMenu.fechado{transform:translateX(calc(-100% - 24px));opacity:0;pointer-events:none}"+
 "#korvilMenu h1{font-size:15px;letter-spacing:1px;margin:0 0 3px;color:#fff}"+
 "#korvilMenu .sub{font-size:12px;color:#7dd3fc;margin-bottom:10px;line-height:1.4}"+
 "#korvilMenu a,#korvilMenu button{display:block;width:100%;box-sizing:border-box;text-align:left;"+
 "background:#07122e;color:#e0f2fe;border:1px solid #164e7e;border-radius:10px;padding:10px 11px;"+
 "margin:5px 0;font-size:13.5px;text-decoration:none;cursor:pointer;font-family:Arial,sans-serif}"+
 "#korvilMenu a.ativo{background:#0a2a4e;border-color:"+corCss+";color:#fff;font-weight:800}"+
 "#korvilMenu .linha{display:flex;gap:6px}#korvilMenu .linha button{text-align:center}"+
 "#korvilMenu h2{font-size:11px;letter-spacing:2px;color:"+corCss+";margin:13px 0 5px}"+
 "#korvilComandos{display:none;font-size:13px;line-height:1.6;color:#bae6fd;background:#04101f;"+
 "border:1px solid #123c63;border-radius:10px;padding:10px 12px}"+
 "#korvilComandos.aberto{display:block}"+
 "#korvilSeta{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:31;width:26px;height:64px;"+
 "background:rgba(3,10,28,.85);color:"+corCss+";border:1px solid "+corCss+";border-left:none;"+
 "border-radius:0 12px 12px 0;font-size:18px;cursor:pointer;padding:0}"+
 "#korvilTitulo{position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:5;text-align:center;"+
 "color:#fff;font-family:Arial,sans-serif;pointer-events:none;transition:opacity .8s;"+
 "text-shadow:0 0 16px "+corCss+"}"+
 "#korvilToast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:40;display:none;"+
 "background:rgba(3,12,30,.92);color:#e0f2fe;border:1px solid "+corCss+";border-radius:12px;"+
 "padding:10px 16px;font-size:14px;font-family:Arial,sans-serif;pointer-events:none}";
document.head.appendChild(style);
var titulo=document.createElement("div");titulo.id="korvilTitulo";
titulo.innerHTML='<div style="font-size:clamp(17px,3vw,28px);font-weight:900;letter-spacing:2px">'+nome+
 '</div><div style="color:#8fd0ff;font-size:13px;margin-top:3px">'+sub+"</div>";
document.body.appendChild(titulo);
var titT=null;
function mostrarTitulo(){titulo.style.opacity="1";clearTimeout(titT);
 titT=setTimeout(function(){titulo.style.opacity="0";},4000);}
mostrarTitulo();
var nav=document.createElement("nav");nav.id="korvilMenu";
nav.setAttribute("aria-label","Menu lateral do ambiente");
var html="<h1>"+nome.toUpperCase()+"</h1><div class=\"sub\">"+sub+
 "<br>Ambiente fisico animado - ESTRUTUARIO - Torre KORVIL</div>";
if(menuItens.length){html+="<h2>AMBIENTES</h2>";
 menuItens.forEach(function(m){
  html+='<a href="'+m[1]+'"'+(m[0]===nome?' class="ativo"':"")+">"+m[0]+"</a>";});}
if(tipo==="terreo"||(tipo==="recepcao"&&C.andar)){
 html+="<h2>RECEPCAO "+(C.setor||"CENTRAL")+"</h2><div class=\"linha\">"+
  ["A","B","C","D"].map(function(l){
   return '<button type="button" data-ala="'+l+'">'+l+"</button>";}).join("")+"</div>";}
html+="<h2>VISTA</h2><div class=\"linha\">"+
 '<button type="button" id="kGirar">Girar</button>'+
 '<button type="button" id="kCima">De cima</button>'+
 '<button type="button" id="kFrente">Frente</button></div>'+
 "<h2>ARQUIVO</h2>"+
 '<button type="button" id="kComandos">Ver comandos</button>'+
 '<div id="korvilComandos">Arrastar: girar a vista<br>Pinca ou roda do mouse: aproximar e afastar<br>'+
 "Seta na borda esquerda: mostrar e esconder este menu<br>"+
 "Icone da IA no canto inferior direito: abre o chat dela</div>"+
 '<button type="button" id="kCopiar">Copiar codigo completo</button>'+
 '<button type="button" id="kBaixar">Baixar arquivo</button>';
nav.innerHTML=html;document.body.appendChild(nav);
var seta=document.createElement("button");seta.id="korvilSeta";seta.type="button";
seta.textContent="‹";seta.setAttribute("aria-label","Mostrar ou esconder o menu lateral");
seta.setAttribute("aria-expanded","true");document.body.appendChild(seta);
var menuAberto=true;
seta.addEventListener("click",function(){
 menuAberto=!menuAberto;
 nav.classList.toggle("fechado",!menuAberto);
 seta.textContent=menuAberto?"‹":"›";
 seta.setAttribute("aria-expanded",menuAberto?"true":"false");});
var toast=document.createElement("div");toast.id="korvilToast";document.body.appendChild(toast);
var toastT=null;
function showToast(msg){toast.textContent=msg;toast.style.display="block";
 clearTimeout(toastT);toastT=setTimeout(function(){toast.style.display="none";},2400);}
function codigoCompleto(){return "<!DOCTYPE html>\n"+document.documentElement.outerHTML;}
document.getElementById("kComandos").addEventListener("click",function(){
 document.getElementById("korvilComandos").classList.toggle("aberto");});
document.getElementById("kCopiar").addEventListener("click",function(){
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(codigoCompleto()).then(
   function(){showToast("Codigo completo copiado");},
   function(){showToast("Nao consegui copiar - use Baixar arquivo");});
 }else showToast("Nao consegui copiar - use Baixar arquivo");});
document.getElementById("kBaixar").addEventListener("click",function(){
 var a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([codigoCompleto()],{type:"text/html"}));
 a.download="ambiente-fisico-korvil.html";document.body.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(a.href);},4000);showToast("Arquivo baixado");});

/* ---------- camera: arrastar, pinca, roda, girar automatico ---------- */
var girando=true;
var btnGirar=document.getElementById("kGirar");
function syncGirar(){btnGirar.textContent=girando?"Parar giro":"Girar";}
btnGirar.addEventListener("click",function(){girando=!girando;syncGirar();});
syncGirar();
document.getElementById("kCima").addEventListener("click",function(){
 girando=false;syncGirar();camPhi=0.16;camDist=tipo==="terreo"||tipo==="heliponto"?44:30;});
document.getElementById("kFrente").addEventListener("click",function(){
 girando=false;syncGirar();camTheta=0;camPhi=1.18;camDist=tipo==="terreo"?30:17;});
Array.prototype.forEach.call(nav.querySelectorAll("[data-ala]"),function(b){
 b.addEventListener("click",function(){
  var rot={A:0,B:Math.PI/2,C:Math.PI,D:-Math.PI/2}[b.getAttribute("data-ala")]||0;
  girando=false;syncGirar();camTheta=rot;camPhi=1.32;camDist=15;
  camAlvo.set(Math.sin(rot)*6,1.7,Math.cos(rot)*6);
  showToast("Recepcao "+(C.setor||"Central")+" - ala "+b.getAttribute("data-ala"));});});
var pointers={},lastPinch=0;
canvas.addEventListener("pointerdown",function(e){
 canvas.setPointerCapture(e.pointerId);
 pointers[e.pointerId]={x:e.clientX,y:e.clientY};
 girando=false;syncGirar();mostrarTitulo();});
canvas.addEventListener("pointermove",function(e){
 if(!pointers[e.pointerId])return;
 var prev=pointers[e.pointerId],dx=e.clientX-prev.x,dy=e.clientY-prev.y;
 pointers[e.pointerId]={x:e.clientX,y:e.clientY};
 var ids=Object.keys(pointers);
 if(ids.length===2){var a=pointers[ids[0]],b=pointers[ids[1]];
  var d=Math.hypot(a.x-b.x,a.y-b.y);
  if(lastPinch>0)camDist=Math.min(60,Math.max(4,camDist*lastPinch/d));
  lastPinch=d;return;}
 lastPinch=0;
 camTheta-=dx*0.005;camPhi=Math.min(1.5,Math.max(0.1,camPhi-dy*0.005));});
function endPointer(e){delete pointers[e.pointerId];lastPinch=0;}
canvas.addEventListener("pointerup",endPointer);
canvas.addEventListener("pointercancel",endPointer);
canvas.addEventListener("wheel",function(e){e.preventDefault();
 girando=false;syncGirar();
 camDist=Math.min(60,Math.max(4,camDist*(e.deltaY>0?1.1:0.9)));},{passive:false});

function resize(){renderer.setSize(window.innerWidth,window.innerHeight,false);
 camera.aspect=window.innerWidth/window.innerHeight;camera.updateProjectionMatrix();}
window.addEventListener("resize",resize);resize();
var clock=new THREE.Clock(),elapsed=0,frames=0,fpsT=0,naTela=true;
if(window.IntersectionObserver){new IntersectionObserver(function(e){naTela=e[0].isIntersecting;}).observe(canvas);}
function animate(){
 requestAnimationFrame(animate);
 if(document.hidden||!naTela){clock.getDelta();return;}
 var dt=Math.min(clock.getDelta(),0.05);elapsed+=dt;
 animados.forEach(function(fn){fn(elapsed,dt);});
 if(girando)camTheta+=dt*0.16;
 var sp=Math.sin(camPhi);
 camera.position.set(camAlvo.x+camDist*sp*Math.sin(camTheta),
  Math.max(0.6,camAlvo.y+camDist*Math.cos(camPhi)),
  camAlvo.z+camDist*sp*Math.cos(camTheta));
 camera.lookAt(camAlvo);
 renderer.render(scene,camera);
 /* qualidade adaptativa: se estiver lento, baixa a resolucao interna */
 frames++;fpsT+=dt;
 if(fpsT>=2){var fps=frames/fpsT;frames=0;fpsT=0;
  if(fps<28&&DPR>0.75){DPR=Math.max(0.75,DPR-0.25);renderer.setPixelRatio(DPR);resize();}
  if(fps<18){scene.traverse(function(o){if(o.isPointLight)o.visible=false;});}}
}
animate();

};
})();
