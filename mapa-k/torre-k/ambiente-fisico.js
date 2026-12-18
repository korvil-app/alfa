/* KORVIL - motor de ambientes FISICOS animados (ESTRUTUARIO fisico, repo do Alfa).
   Arquivo compartilhado leve: cada ambiente.html pequeno traz so a configuracao
   (nome, tipo, cor original, menu, itens) e carrega este motor + three.min.js.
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
var DPR=Math.min(window.devicePixelRatio||1,1.5);
renderer.setPixelRatio(DPR);
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
if("outputColorSpace" in renderer)renderer.outputColorSpace=THREE.SRGBColorSpace;
var scene=new THREE.Scene();scene.background=new THREE.Color(0x01020a);
scene.fog=new THREE.Fog(0x01020a,60,150);
var camera=new THREE.PerspectiveCamera(58,1,0.1,320);
scene.add(new THREE.HemisphereLight(0x93c5fd,0x02040c,0.9));
var key=new THREE.DirectionalLight(0xdbeafe,1.15);key.position.set(18,28,22);scene.add(key);
[[0,4,6],[0,4,-6],[8,4,0],[-8,4,0]].forEach(function(p){
 var l=new THREE.PointLight(COR.getHex(),42,36,1.8);l.position.set(p[0],p[1],p[2]);scene.add(l);});

function std(c,r,m,x){var o={color:c,roughness:r==null?0.55:r,metalness:m==null?0.3:m};
 if(x)for(var k in x)o[k]=x[k];return new THREE.MeshStandardMaterial(o);}
function neon(c,op){return new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?1:op});}
var MAT={black:std(0x04040c,0.35,0.55),wall:std(0x0a1024,0.65,0.25),floor:std(0x05070f,0.32,0.6),
 carpet:std(0x0a1a38,0.9,0.05),desk:std(0x0b1e3a,0.3,0.5),chrome:std(0xb8c7dd,0.25,0.85),
 white:std(0xe8eef7,0.6,0.05),cream:std(0xf3ead2,0.85,0),green:std(0x065f46,0.8,0.05),
 glass:std(COR.getHex(),0.12,0.2,{transparent:true,opacity:0.22,depthWrite:false}),
 cor:std(COR.getHex(),0.4,0.4),neon:neon(COR.getHex()),neonSoft:neon(COR.getHex(),0.55)};
function box(w,h,d,mat,x,y,z,p){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
 m.position.set(x||0,y||0,z||0);(p||scene).add(m);return m;}
function cyl(rt,rb,h,mat,x,y,z,p,seg){var m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||20),mat);
 m.position.set(x||0,y||0,z||0);(p||scene).add(m);return m;}
function plane(w,h,mat,x,y,z,p){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
 m.position.set(x||0,y||0,z||0);(p||scene).add(m);return m;}
function textTex(lines,w,h){
 var c=document.createElement("canvas");c.width=w||1024;c.height=h||256;var x=c.getContext("2d");
 x.fillStyle="#020a18";x.fillRect(0,0,c.width,c.height);
 x.strokeStyle=corCss;x.lineWidth=8;x.strokeRect(8,8,c.width-16,c.height-16);
 x.textAlign="center";x.textBaseline="middle";
 lines.forEach(function(ln,i){x.font=(ln.b?"800 ":"600 ")+(ln.s||64)+"px Arial,sans-serif";
  x.fillStyle=ln.c||"#e0f2fe";x.fillText(ln.t,c.width/2,c.height*(lines.length===1?0.52:0.3+i*0.4));});
 var t=new THREE.CanvasTexture(c);t.anisotropy=4;
 if("colorSpace" in t)t.colorSpace=THREE.SRGBColorSpace;return t;}
function sign(lines,w,h,x,y,z,ry,p){
 var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),
  new THREE.MeshBasicMaterial({map:textTex(lines)}));
 m.position.set(x,y,z);m.rotation.y=ry||0;(p||scene).add(m);return m;}
var animados=[]; /* funcoes(t,dt) chamadas a cada quadro */
function person(x,z,ry,shirt){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);
 var body=new THREE.Mesh(new THREE.CapsuleGeometry(0.21,0.85,4,10),std(shirt||0x123a6e,0.8,0.05));
 body.position.y=1.02;g.add(body);
 var head=new THREE.Mesh(new THREE.SphereGeometry(0.145,14,12),std(0xd9b48f,0.7,0.02));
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
 [0.95,1.2].forEach(function(r,i){var tr=new THREE.Mesh(new THREE.TorusGeometry(r,0.022,8,64),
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
 var ring=new THREE.Mesh(new THREE.TorusGeometry(1.78,0.03,8,64),MAT.neon);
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
function cenaRecepcao(){
 room(18,14);screenWall(0,-6.55,0);
 counter(0,1.2,0,C.ala||"");
 sofa(-6.2,3.6,Math.PI/2);sofa(6.2,3.6,-Math.PI/2);
 desk(-6.4,-3.4,Math.PI/2);desk(6.4,-3.4,-Math.PI/2);
 walker(0,6.2,0,2.9,0.1);walker(-3.4,5.6,-3.4,-1.5,0.55);walker(3.4,-1.5,3.4,5.6,0.8);
}
function cenaTerreo(){
 /* tamanho real da torre: 36x36, pe-direito 4,4, cruz (+), elevador no centro,
    4 recepcoes A/B/C/D mesmo padrao, so muda a letra */
 W=36;D=36;camDist=30;camPhi=0.95;
 var f=plane(36,36,MAT.floor,0,0,0);f.rotation.x=-Math.PI/2;
 [[9.25,9.25],[-9.25,9.25],[9.25,-9.25],[-9.25,-9.25]].forEach(function(p){
  var q=plane(13.5,13.5,MAT.carpet,p[0],0.012,p[1]);q.rotation.x=-Math.PI/2;});
 [[0.16,36,0,0],[36,0.16,0,0]].forEach(function(s){
  var st=plane(s[0],s[1],MAT.neonSoft,s[2],0.03,s[3]);st.rotation.x=-Math.PI/2;});
 var ring=new THREE.Mesh(new THREE.RingGeometry(3.1,3.35,64),MAT.neon);
 ring.rotation.x=-Math.PI/2;ring.position.y=0.035;scene.add(ring);
 var alas=[["A",0],["B",Math.PI/2],["C",Math.PI],["D",-Math.PI/2]];
 alas.forEach(function(ala){
  var g=new THREE.Group();g.rotation.y=ala[1];scene.add(g);
  /* fachada com aberturas: porta 1,05 no meio, passagens Kombi 2,6 a 14,2 do centro */
  var abert=[[-14.2,2.6,2.7],[0,1.05,2.35],[14.2,2.6,2.7]],bordas=[-18];
  abert.forEach(function(o){bordas.push(o[0]-o[1]/2,o[0]+o[1]/2);});bordas.push(18);
  for(var i=0;i<bordas.length;i+=2){var a=bordas[i],b=bordas[i+1];
   if(b-a>0.01)box(b-a,H,0.35,MAT.wall,(a+b)/2,H/2,18,g);}
  abert.forEach(function(o){box(o[1],H-o[2],0.35,MAT.wall,o[0],(H+o[2])/2,18,g);
   box(o[1]+0.24,0.12,0.08,MAT.neon,o[0],o[2]+0.06,17.78,g);});
  sign([{t:ala[0],s:150,b:1,c:corCss}],0.85,0.85,0,3.1,17.75,Math.PI,g);
  /* rampas descendo para dentro, rumo a garagem meio-subsolo */
  [-1,1].forEach(function(sd){
   var ramp=box(2.6,0.14,11,std(0x0a0a16,0.9,0.05),sd*14.2,-1.15,12.7,g);
   ramp.rotation.x=Math.atan2(2.3,11);
   [-1,1].forEach(function(gs){
    var guard=box(0.06,1.0,11,MAT.glass,sd*14.2+gs*1.38,-0.8,12.7,g);
    guard.rotation.x=Math.atan2(2.3,11);});});
  /* recepcao da ala: mesmo padrao nas 4, so a letra muda */
  var cg=new THREE.Group();cg.rotation.y=ala[1];scene.add(cg);
  var balcao=counter(0,0,0,ala[0]);scene.remove(balcao);cg.add(balcao);
  balcao.position.set(0,0,9.6);balcao.rotation.y=Math.PI;
  sofa(0,0,0); /* placeholder removido abaixo */
 });
 /* remove sofas placeholder da origem */
 scene.children.slice().forEach(function(o){
  if(o.type==="Group"&&o.position.length()===0&&o.children.length===5)scene.remove(o);});
 /* elevador de vidro no centro da cruz (+) */
 [[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach(function(p){
  box(0.18,H,0.18,MAT.neon,p[0],H/2,p[1]);});
 box(3.7,0.22,3.7,MAT.black,0,H-0.11,0);
 var cab=box(3.1,2.9,3.1,MAT.glass,0,1.55,0);
 var col=cyl(0.3,0.3,2.6,neon(0xe0f2fe,0.95),0,1.55,0);
 var portas=[];
 alas.forEach(function(ala){var g=new THREE.Group();g.rotation.y=ala[1];scene.add(g);
  var dl=box(0.62,2.4,0.06,MAT.desk,-0.32,1.32,1.58,g);
  var dr=box(0.62,2.4,0.06,MAT.desk,0.32,1.32,1.58,g);portas.push([dl,dr]);});
 animados.push(function(t){var c=(t%7)/7,o=c<0.18?c/0.18:(c<0.55?1:(c<0.73?1-(c-0.55)/0.18:0));
  portas.forEach(function(d){d[0].position.x=-0.32-o*0.55;d[1].position.x=0.32+o*0.55;});});
 sign([{t:"ELEVADOR",s:72,b:1},{t:"T - 1 - 2 - 3 - 4",s:64,c:"#7dd3fc"}],2.6,0.85,0,3.62,1.9,0);
 /* teto com cruz de luz */
 box(0.5,0.06,36,neon(0xbae6fd,0.95),0,H-0.05,0);box(36,0.06,0.5,neon(0xbae6fd,0.95),0,H-0.05,0);
 walker(0,17,0,11.4,0.05);walker(17,0,2.8,0,0.35);walker(-17,0,-2.8,0,0.6);walker(0,-17,0,-2.8,0.85);
 var carro=kombi(14.2,16,Math.PI);
 animados.push(function(t){var u=(t%16)/16,d=u<0.5?u*2:(1-u)*2,s=d*d*(3-2*d);
  carro.position.set(14.2,0.05-1.9*s,19.5-12*s);
  carro.rotation.y=u<0.5?Math.PI:0;
  carro.rotation.x=(u<0.5?1:-1)*Math.atan2(2.3,11)*0.85;});
}

function cenaRecepcaoAndar(){
 /* andar inteiro 36x36, pe-direito 4,4: uma recepcao dentro de cada ala
    A/B/C/D, mesmo padrao visual, so muda a letra e a identidade do setor.
    As recepcoes sao as entradas internas; as salas vem depois delas. */
 W=36;D=36;camDist=30;camPhi=0.95;
 var f=plane(36,36,MAT.floor,0,0,0);f.rotation.x=-Math.PI/2;
 [[9.25,9.25],[-9.25,9.25],[9.25,-9.25],[-9.25,-9.25]].forEach(function(p){
  var q=plane(13.5,13.5,MAT.carpet,p[0],0.012,p[1]);q.rotation.x=-Math.PI/2;});
 [[0.16,36,0,0],[36,0.16,0,0]].forEach(function(s){
  var st=plane(s[0],s[1],MAT.neonSoft,s[2],0.03,s[3]);st.rotation.x=-Math.PI/2;});
 var ring=new THREE.Mesh(new THREE.RingGeometry(3.1,3.35,64),MAT.neon);
 ring.rotation.x=-Math.PI/2;ring.position.y=0.035;scene.add(ring);
 var alas=[["A",0],["B",Math.PI/2],["C",Math.PI],["D",-Math.PI/2]];
 alas.forEach(function(ala){
  var g=new THREE.Group();g.rotation.y=ala[1];scene.add(g);
  /* fachada do andar: porta de pessoas 1,05x2,35 no meio da ala */
  box(16.95,H,0.35,MAT.wall,-9.02,H/2,18,g);box(16.95,H,0.35,MAT.wall,9.02,H/2,18,g);
  box(1.05,H-2.35,0.35,MAT.wall,0,(H+2.35)/2,18,g);
  box(1.3,0.12,0.08,MAT.neon,0,2.42,17.78,g);
  var dl=box(0.52,2.35,0.06,MAT.glass,-0.27,1.18,17.85,g);
  var dr=box(0.52,2.35,0.06,MAT.glass,0.27,1.18,17.85,g);
  animados.push(function(t){var o=(Math.sin(t*0.7)+1)/2*0.34;
   dl.position.x=-0.27-o;dr.position.x=0.27+o;});
  sign([{t:ala[0],s:150,b:1,c:corCss}],0.85,0.85,0,3.1,17.75,Math.PI,g);
  box(35.6,0.09,0.05,MAT.neonSoft,0,H-0.45,17.78,g);
  /* recepcao da ala: mesmo padrao nas 4, so a letra muda */
  var balcao=counter(0,0,0,ala[0]);scene.remove(balcao);g.add(balcao);
  balcao.position.set(0,0,9.6);balcao.rotation.y=Math.PI;
  var sf=sofa(-6.4,12.6,Math.PI/2);scene.remove(sf);g.add(sf);
  var sf2=sofa(6.4,12.6,-Math.PI/2);scene.remove(sf2);g.add(sf2);
 });
 /* elevador de vidro no centro da cruz (+) */
 [[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach(function(p){
  box(0.18,H,0.18,MAT.neon,p[0],H/2,p[1]);});
 box(3.7,0.22,3.7,MAT.black,0,H-0.11,0);
 box(3.1,2.9,3.1,MAT.glass,0,1.55,0);
 cyl(0.3,0.3,2.6,neon(0xe0f2fe,0.95),0,1.55,0);
 var portas=[];
 alas.forEach(function(ala){var g=new THREE.Group();g.rotation.y=ala[1];scene.add(g);
  var dl=box(0.62,2.4,0.06,MAT.desk,-0.32,1.32,1.58,g);
  var dr=box(0.62,2.4,0.06,MAT.desk,0.32,1.32,1.58,g);portas.push([dl,dr]);});
 animados.push(function(t){var c=(t%7)/7,o=c<0.18?c/0.18:(c<0.55?1:(c<0.73?1-(c-0.55)/0.18:0));
  portas.forEach(function(d){d[0].position.x=-0.32-o*0.55;d[1].position.x=0.32+o*0.55;});});
 sign([{t:"ELEVADOR",s:72,b:1},{t:(C.setor||nome.toUpperCase()),s:54,c:"#7dd3fc"}],2.6,0.85,0,3.62,1.9,0);
 box(0.5,0.06,36,neon(0xbae6fd,0.95),0,H-0.05,0);box(36,0.06,0.5,neon(0xbae6fd,0.95),0,H-0.05,0);
 walker(0,17,0,11.4,0.05);walker(17,0,2.8,0,0.35);walker(-17,0,-2.8,0,0.6);walker(0,-17,0,-2.8,0.85);
}
function cenaSala(){
 room(18,14);screenWall(0,-6.55,0);
 desk(-4.5,-2.5,0);desk(0,-2.5,0);desk(4.5,-2.5,0);desk(-4.5,1.8,Math.PI);desk(4.5,1.8,Math.PI);
 sofa(0,4.6,Math.PI);itensTotens(5.9);
 walker(-6,5.5,6,5.5,0.2);person(-4.5,-1.4,Math.PI);person(4.5,3.0,0);
}
function cenaEspera(){
 room(18,14);screenWall(0,-6.55,0);
 sofa(-4.6,0.5,Math.PI);sofa(4.6,0.5,Math.PI);sofa(-4.6,4.2,0);sofa(4.6,4.2,0);
 box(2.2,0.42,0.8,MAT.black,0,0.21,2.3);box(2.2,0.07,0.8,MAT.desk,0,0.45,2.3);
 person(-4.6,1.6,Math.PI);person(4.6,1.6,Math.PI);
 walker(0,6.2,0,-3.5,0.4);
}
function cenaTecnologia(){
 room(18,14);screenWall(0,-6.55,0);
 [-7.6,-6.2,6.2,7.6].forEach(function(x,i){
  box(1.1,2.6,0.8,MAT.black,x,1.3,-3.5);
  for(var r=0;r<6;r++)box(0.9,0.07,0.05,neon(COR.getHex(),0.5+((r+i)%3)*0.25),x,0.45+r*0.38,-3.05);});
 desk(-3.2,0.5,0);desk(3.2,0.5,0);holoTable(0,3.6,nome.toUpperCase());
 walker(-5,5.8,5,5.8,0.3);
}
function cenaAcademia(){
 room(20,15);screenWall(0,-7.05,0);W=20;D=15;
 /* esteiras */
 [-6.5,-3.8,3.8,6.5].forEach(function(x,i){
  box(0.85,0.18,2.1,MAT.black,x,0.12,-3.6);
  box(0.7,0.05,1.8,std(0x111827,0.9,0.05),x,0.24,-3.6);
  box(0.08,1.15,0.08,MAT.chrome,x-0.36,0.75,-4.55);box(0.08,1.15,0.08,MAT.chrome,x+0.36,0.75,-4.55);
  box(0.85,0.45,0.07,MAT.black,x,1.42,-4.55);
  plane(0.7,0.32,neon(COR.getHex(),0.85),x,1.42,-4.5);
  var p=person(x,-3.7,Math.PI,0x0f2d4d);
  animados.push(function(t){p.position.y=Math.abs(Math.sin(t*8+i))*0.07;});});
 /* rack de halteres + banco + colchonetes */
 box(4.6,0.1,0.6,MAT.black,-5.2,0.55,1.8);box(4.6,0.1,0.6,MAT.black,-5.2,1.05,1.8);
 for(var i=0;i<8;i++){[-0.18,0.18].forEach(function(dz){
  var h=cyl(0.16,0.16,0.12,MAT.black,-7.1+i*0.55,1.22,1.8+dz);h.rotation.x=Math.PI/2;});}
 box(0.45,0.12,1.7,MAT.carpet,5.2,0.5,1.8);box(0.4,0.45,0.4,MAT.black,5.2,0.23,1.2);box(0.4,0.45,0.4,MAT.black,5.2,0.23,2.4);
 [-2.4,0,2.4].forEach(function(x){box(0.75,0.05,2.0,MAT.cor,x,0.04,3.6);});
 person(0,3.6,0,0x164e63);walker(-7,6,7,6,0.15);
 sign([{t:"PROJETO TRANSFORMACAO",s:64,b:1},{t:"TREINAMENTO PERSONALIZADO",s:46,c:"#7dd3fc"}],6.4,1.5,0,3.3,6.9,Math.PI);
}
function cenaAvaliacao(){
 room(16,13);screenWall(0,-6.05,0);
 box(1.4,0.12,1.4,MAT.desk,-3.6,0.06,0.5); /* plataforma/balanca */
 box(0.12,2.2,0.12,MAT.chrome,-4.25,1.1,0.5);box(0.7,0.08,0.3,MAT.black,-3.95,2.15,0.5);
 person(-3.6,0.5,0,0x1e3a5f);desk(2.8,0.5,-Math.PI/2);person(1.6,0.5,Math.PI/2);
 sofa(0,4.4,Math.PI);itensTotens(5.6);
}
function cenaFinancas(){
 room(18,14);screenWall(0,-6.55,0);
 /* grafico de barras animado na parede */
 var barras=[];
 for(var i=0;i<7;i++){var b=box(0.55,1,0.08,MAT.neon,-3.3+i*1.1,1.6,-6.3);barras.push(b);}
 animados.push(function(t){barras.forEach(function(b,i){
  var h=0.7+((Math.sin(t*1.3+i*1.1)+1)/2)*1.5;b.scale.y=h;b.position.y=1.05+h/2;});});
 /* cofre */
 var cofre=cyl(1.05,1.05,0.5,MAT.chrome,6.9,1.35,-5.6);cofre.rotation.x=Math.PI/2;
 var aro=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.07,10,36),MAT.neon);
 aro.position.set(6.9,1.35,-5.3);scene.add(aro);
 desk(-4.2,0.8,0);desk(0,0.8,0);desk(4.2,0.8,0);
 box(3.6,0.09,1.5,MAT.desk,0,0.78,4.2);
 chair(-1.2,5.3,Math.PI);chair(1.2,5.3,Math.PI);chair(-1.2,3.1,0);chair(1.2,3.1,0);
 walker(-6,6,6,6,0.25);
}
function camaSaude(x,z,ry){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);
 box(0.85,0.18,2.1,MAT.white,0,0.72,0,g);box(0.85,0.14,0.6,MAT.carpet,0,0.86,-0.72,g);
 box(0.7,0.65,1.8,MAT.black,0,0.35,0,g);return g;}
function cenaSaude(){
 room(20,15);W=20;D=15;
 sign([{t:"SAUDE",s:84,b:1},{t:"TERAPIA HOLISTICA - FISIOTERAPIA - DENTISTA",s:42,c:"#7dd3fc"}],7.4,1.8,0,3.35,-7.05,0);
 camaSaude(-6.4,-2.6,0);camaSaude(-3.6,-2.6,0); /* terapia */
 /* barras paralelas fisioterapia */
 [-0.35,0.35].forEach(function(dx){var b=cyl(0.035,0.035,3.4,MAT.chrome,dx,0.95,-2.6);b.rotation.x=Math.PI/2;
  box(0.06,0.95,0.06,MAT.chrome,dx,0.48,-4.1);box(0.06,0.95,0.06,MAT.chrome,dx,0.48,-1.1);});
 person(0,-2.6,0,0x164e63);
 /* cadeira de dentista + foco */
 var dc=new THREE.Group();dc.position.set(5.6,0,-2.6);scene.add(dc);
 box(0.8,0.2,1.5,MAT.carpet,0,0.75,0,dc);
 var enc=box(0.8,1.15,0.18,MAT.carpet,0,1.15,-0.85,dc);enc.rotation.x=0.5;
 box(0.6,0.65,0.8,MAT.black,0,0.35,0,dc);
 box(0.08,1.9,0.08,MAT.chrome,0.85,0.95,-0.6,dc);
 var foco=cyl(0.28,0.36,0.22,neon(0xe0f2fe),0.55,1.95,-0.35,dc);foco.rotation.z=0.6;
 desk(-5,2.6,0);desk(5,2.6,0);sofa(0,5.2,Math.PI);
 walker(-7,6.2,7,6.2,0.3);
}
function cenaBeleza(){
 room(20,15);W=20;D=15;
 sign([{t:"BELEZA",s:84,b:1},{t:"CABELEIREIRO UNISSEX - MANICURE E PEDICURE - ESTETICISTA",s:38,c:"#7dd3fc"}],8.2,1.8,0,3.35,-7.05,0);
 [-6.8,-4.4,-2.0].forEach(function(x){ /* cadeiras + espelhos */
  box(1.15,2.0,0.1,MAT.black,x,1.75,-6.85);
  plane(0.95,1.8,std(0x9fd8f5,0.08,0.9),x,1.75,-6.79);
  box(1.15,0.07,0.07,MAT.neon,x,2.8,-6.8);
  chair(x,-5.6,Math.PI);});
 [2.2,4.6].forEach(function(x){ /* manicure */
  box(1.5,0.08,0.8,MAT.white,x,0.78,-4.6);box(1.3,0.72,0.65,MAT.black,x,0.37,-4.6);
  chair(x,-3.7,Math.PI);chair(x,-5.5,0);});
 camaSaude(7.2,-4.4,0); /* esteticista */
 sofa(-4.5,3.8,Math.PI);sofa(4.5,3.8,Math.PI);
 walker(-7,6.2,7,6.2,0.45);
}
function cenaAlma(){cenaSaude();}
function cenaMorada(){
 room(18,14);screenWall(0,-6.55,0);
 /* cama */
 box(1.9,0.45,2.7,MAT.white,-5.8,0.35,-3.2);box(1.9,0.18,1.5,MAT.carpet,-5.8,0.62,-2.55);
 box(1.9,1.1,0.14,MAT.black,-5.8,0.85,-4.6);
 sofa(3.8,-2.8,Math.PI);box(2.0,0.42,0.8,MAT.black,3.8,0.21,-0.9);
 /* cozinha */
 box(5.2,0.95,0.85,MAT.black,4.6,0.48,5.9);box(5.2,0.08,0.95,MAT.white,4.6,1.0,5.9);
 box(1.0,2.1,0.8,MAT.chrome,7.9,1.05,5.7);
 desk(-5.6,3.4,0);person(-5.6,4.5,Math.PI);
 walker(-2,5.8,2,5.8,0.2);
}
function cenaHeliponto(){
 W=36;D=36;camDist=34;camPhi=0.8;
 var deck=box(36,0.35,36,MAT.black,0,-0.18,0);
 var anel=new THREE.Mesh(new THREE.RingGeometry(6.4,7.0,72),neon(0xfacc15));
 anel.rotation.x=-Math.PI/2;anel.position.y=0.03;scene.add(anel);
 box(0.7,0.04,5.2,neon(0xfacc15),-1.5,0.03,0);box(0.7,0.04,5.2,neon(0xfacc15),1.5,0.03,0);
 box(3.0,0.04,0.7,neon(0xfacc15),0,0.03,0);
 /* bordas neon + luzes do deck */
 [[36,0.18,0,-17.8],[36,0.18,0,17.8],[0.18,36,-17.8,0],[0.18,36,17.8,0]].forEach(function(s){
  box(s[0],0.22,s[1],MAT.neon,s[2],0.12,s[3]);});
 sign([{t:"HELIPONTO",s:84,b:1},{t:"H - TOPO DA TORRE KORVIL",s:46,c:"#7dd3fc"}],7,1.8,0,2.2,-16.8,0);
 /* helicoptero pousado, rotor girando devagar */
 var heli=new THREE.Group();heli.position.set(0,0,0);scene.add(heli);
 var corpo=new THREE.Mesh(new THREE.SphereGeometry(1.55,24,18),MAT.desk);
 corpo.scale.set(1,0.82,1.7);corpo.position.y=1.65;heli.add(corpo);
 var cabine=new THREE.Mesh(new THREE.SphereGeometry(1.15,24,18),MAT.glass);
 cabine.scale.set(0.92,0.78,1.0);cabine.position.set(0,1.8,1.55);heli.add(cabine);
 var cauda=cyl(0.16,0.42,4.6,MAT.desk,0,1.95,-4.4,heli);cauda.rotation.x=Math.PI/2-0.12;
 box(0.08,1.1,0.7,MAT.cor,0,2.35,-6.6,heli);
 [-1.05,1.05].forEach(function(x){
  var pat=cyl(0.06,0.06,4.2,MAT.chrome,x,0.28,0.3,heli);pat.rotation.x=Math.PI/2;
  box(0.07,0.75,0.07,MAT.chrome,x,0.65,1.4,heli);box(0.07,0.75,0.07,MAT.chrome,x,0.65,-0.9,heli);});
 var rotor=new THREE.Group();rotor.position.set(0,3.15,0);heli.add(rotor);
 cyl(0.14,0.14,0.5,MAT.chrome,0,-0.15,0,rotor);
 for(var i=0;i<4;i++){var pa=box(0.34,0.05,6.4,MAT.black,0,0.12,0,rotor);pa.rotation.y=i*Math.PI/4;}
 animados.push(function(t,dt){rotor.rotation.y+=dt*2.2;});
 person(4.8,4.8,-2.2);walker(-9,9,-4,4,0.3);
}
function cenaGaragem(){
 W=36;D=24;camDist=28;camPhi=0.95;
 var f=plane(36,24,std(0x0a0a14,0.9,0.05),0,0,0);f.rotation.x=-Math.PI/2;
 box(36,H,0.35,MAT.wall,0,H/2,-12);box(0.35,H,24,MAT.wall,-18,H/2,0);box(0.35,H,24,MAT.wall,18,H/2,0);
 for(var i=-2;i<=2;i++)box(36,0.16,0.3,MAT.black,0,H,i*4.6);
 box(0.5,0.06,24,neon(0xbae6fd,0.9),0,H-0.12,0);
 sign([{t:"GARAGEM EXCLUSIVA",s:72,b:1},{t:"0 - MEIO SUBSOLO",s:46,c:"#7dd3fc"}],7.4,1.8,0,3.35,-11.75,0);
 /* vagas numeradas dos dois lados */
 var n=1;
 [-8.6,8.6].forEach(function(z){
  for(var i=0;i<10;i++){var x=-15.3+i*3.4;
   box(0.09,0.03,5.2,MAT.neonSoft,x-1.55,0.03,z);box(0.09,0.03,5.2,MAT.neonSoft,x+1.55,0.03,z);
   sign([{t:String(n++),s:110,b:1,c:corCss}],0.8,0.8,x,0.06,z+(z<0?2.2:-2.2),0)
    .rotation.x=-Math.PI/2;
   if(i%3!==1)kombi(x,z,z<0?0:Math.PI);}});
 /* rampas de subida para o terreo */
 [-14.2,14.2].forEach(function(x){
  var ramp=box(2.6,0.14,10,std(0x0a0a16,0.9,0.05),x,1.0,13.5);
  ramp.rotation.x=-Math.atan2(2.2,10);});
 var carro=kombi(-10,0,Math.PI/2);
 animados.push(function(t){var u=(t%18)/18,d=u<0.5?u*2:(1-u)*2,s=d*d*(3-2*d);
  carro.position.set(-13+26*s,0,0);carro.rotation.y=u<0.5?Math.PI/2:-Math.PI/2;});
 walker(-6,3.4,6,3.4,0.2);
}
function cenaLaboratorio(){
 room(20,15);W=20;D=15;screenWall(0,-7.05,0);
 [-6.2,0,6.2].forEach(function(x){
  box(4.6,0.09,1.2,MAT.white,x,0.92,-3.8);box(4.3,0.85,1.0,MAT.black,x,0.44,-3.8);
  for(var i=0;i<5;i++){var corF=[0x22d3ee,0xa78bfa,0x34d399,0xfbbf24,0xf472b6][i];
   cyl(0.09,0.13,0.42,std(corF,0.2,0.1,{transparent:true,opacity:0.8}),x-1.7+i*0.85,1.18,-3.8);}});
 holoTable(0,2.2,"LABORATORIO");
 /* braco robotico */
 var base=cyl(0.42,0.52,0.7,MAT.black,6.4,0.35,2.2);
 var braco=new THREE.Group();braco.position.set(6.4,0.7,2.2);scene.add(braco);
 var seg1=box(0.22,1.7,0.22,MAT.chrome,0,0.85,0,braco);seg1.rotation.z=0.35;
 var seg2=box(0.18,1.4,0.18,MAT.cor,0.85,1.75,0,braco);seg2.rotation.z=-0.9;
 animados.push(function(t){braco.rotation.y=Math.sin(t*0.7)*0.9;});
 desk(-6.2,2.6,0);walker(-7,6,7,6,0.35);
}
function cenaIA(){
 room(18,14);screenWall(0,-6.55,0);
 holoTable(0,0.6,nome.toUpperCase());
 desk(-6.3,-3.2,Math.PI/2);desk(6.3,-3.2,-Math.PI/2);
 desk(-6.3,2.8,Math.PI/2);desk(6.3,2.8,-Math.PI/2);
 itensTotens(5.9);
 walker(-3.8,5.6,3.8,5.6,0.25);person(-5.2,-3.2,Math.PI/2);person(5.2,2.8,-Math.PI/2);
}
function cenaSubIAs(){
 room(18,14);screenWall(0,-6.55,0);
 for(var i=0;i<6;i++){var x=-7.5+i*3;
  cyl(0.85,0.95,0.35,MAT.black,x,0.18,-2.2,scene,24);
  var pod=cyl(0.72,0.72,2.3,MAT.glass,x,1.5,-2.2,scene,24);
  var core=new THREE.Mesh(new THREE.OctahedronGeometry(0.34),
   std(COR.getHex(),0.15,0.3,{transparent:true,opacity:0.75,emissive:COR.getHex(),emissiveIntensity:0.4}));
  core.position.set(x,1.55,-2.2);scene.add(core);
  (function(c,off){animados.push(function(t){c.rotation.y=t*1.1+off;
   c.position.y=1.55+Math.sin(t*1.6+off)*0.12;});})(core,i);}
 holoTable(0,3.2,nome.toUpperCase());
 walker(-6,6,6,6,0.4);
}
/* ---------- cenas internas T/1/2/3/4 (ambientes e salas depois das recepcoes) ---------- */
function mesaReuniao(x,z){
 box(3.8,0.09,1.6,MAT.desk,x,0.78,z);box(3.4,0.72,1.3,MAT.black,x,0.37,z);
 chair(x-1.3,z+1.25,Math.PI);chair(x+1.3,z+1.25,Math.PI);
 chair(x-1.3,z-1.25,0);chair(x+1.3,z-1.25,0);
 person(x-1.3,z+1.9,Math.PI);person(x+1.3,z-1.9,0);}
function cenaAgencia(){
 room(18,14);screenWall(0,-6.55,0);
 desk(-5.2,-2.8,0);desk(0,-2.8,0);desk(5.2,-2.8,0);
 mesaReuniao(0,2.6);sofa(-6.2,4.6,Math.PI/2);sofa(6.2,4.6,-Math.PI/2);
 itensTotens(6.0);walker(-6,5.8,6,5.8,0.2);}
function cenaCursos(){
 room(20,15);W=20;D=15;screenWall(0,-7.05,0);
 /* carteiras de sala de aula em fileiras, professor na frente */
 for(var f=0;f<3;f++)for(var c=0;c<4;c++){
  var x=-6.3+c*4.2,z=-2.6+f*2.9;
  box(1.5,0.07,0.75,MAT.desk,x,0.74,z);box(1.3,0.68,0.6,MAT.black,x,0.35,z);
  chair(x,z+0.85,Math.PI);
  if((f+c)%2===0)person(x,z+0.85,Math.PI,0x123a6e);}
 desk(0,-5.4,Math.PI);person(0,-6.2,0,0x0b2a52);
 walker(-8,6.4,8,6.4,0.3);}
function cenaBancada(){
 room(18,14);screenWall(0,-6.55,0);
 /* bancadas de manutencao com celulares, luminarias e prateleiras de pecas */
 [-4.8,0,4.8].forEach(function(x,i){
  box(3.6,0.09,1.25,MAT.white,x,0.92,-2.6);box(3.3,0.85,1.05,MAT.black,x,0.44,-2.6);
  for(var k=0;k<4;k++){var cel=box(0.34,0.04,0.68,MAT.black,x-1.25+k*0.85,1.0,-2.6);
   plane(0.28,0.6,neon(COR.getHex(),0.85),x-1.25+k*0.85,1.03,-2.6).rotation.x=-Math.PI/2;}
  box(0.07,0.85,0.07,MAT.chrome,x+1.5,1.35,-3.05);
  var lamp=cyl(0.3,0.42,0.28,neon(0xe0f2fe),x+1.5,1.85,-2.9);lamp.rotation.z=0.35;
  chair(x,-1.2,Math.PI);person(x,-1.2,Math.PI,0x123a6e);});
 [-6.8,6.8].forEach(function(x){
  box(1.1,2.5,0.55,MAT.black,x,1.25,-5.9);
  for(var r=0;r<5;r++)box(0.9,0.3,0.06,MAT.neonSoft,x,0.45+r*0.48,-5.6);});
 mesaReuniao(0,3.4);walker(-6,6,6,6,0.35);}
function cenaConsultoria(){
 room(18,14);screenWall(0,-6.55,0);
 mesaReuniao(0,0.6);desk(-6.0,-3.6,Math.PI/2);desk(6.0,-3.6,-Math.PI/2);
 sofa(-5.6,4.6,Math.PI);sofa(5.6,4.6,Math.PI);itensTotens(6.0);
 walker(-6,5.9,6,5.9,0.25);}
function cenaEletricista(){
 room(18,14);screenWall(0,-6.55,0);
 /* painel eletrico com disjuntores e cabos neon */
 box(3.4,2.5,0.25,MAT.black,-4.6,1.6,-6.6);
 for(var r=0;r<4;r++)for(var c=0;c<6;c++)
  box(0.34,0.3,0.08,(r+c)%3?MAT.neonSoft:MAT.neon,-5.9+c*0.52,0.85+r*0.52,-6.44);
 [0xfacc15,0x38bdf8,0xf472b6].forEach(function(corC,i){
  var cabo=cyl(0.035,0.035,4.6,neon(corC,0.9),-4.6+(i-1)*0.5,2.1,-5.4);
  cabo.rotation.x=Math.PI/2.4;});
 box(3.6,0.09,1.25,MAT.white,2.8,0.92,-2.8);box(3.3,0.85,1.05,MAT.black,2.8,0.44,-2.8);
 person(2.8,-1.4,Math.PI,0x713f12);chair(2.8,-1.4,Math.PI);
 desk(5.8,1.8,0);sofa(-4.8,3.8,Math.PI);itensTotens(6.0);
 walker(-6,5.8,6,5.8,0.3);}
function cenaLimpeza(){
 room(18,14);screenWall(0,-6.55,0);
 /* carrinho de limpeza, baldes e prateleira de produtos */
 var car=new THREE.Group();car.position.set(-3.4,0,0.4);scene.add(car);
 box(1.5,0.95,0.85,MAT.desk,0,0.72,0,car);box(1.5,0.08,0.85,MAT.neon,0,1.24,0,car);
 [[-0.6,-0.3],[0.6,-0.3],[-0.6,0.3],[0.6,0.3]].forEach(function(p){
  var w=cyl(0.14,0.14,0.08,MAT.black,p[0],0.14,p[1],car,14);w.rotation.z=Math.PI/2;});
 cyl(0.3,0.24,0.45,MAT.cor,0.95,0.23,0.2,car);
 var cabo=cyl(0.03,0.03,1.7,MAT.chrome,1.15,0.95,-0.25,car);cabo.rotation.z=0.3;
 person(-4.9,0.4,Math.PI/2,0x065f46);
 box(3.6,2.3,0.5,MAT.black,5.6,1.15,-6.2);
 [0x22d3ee,0xa78bfa,0x34d399,0xfbbf24].forEach(function(corC,i){
  cyl(0.16,0.16,0.62,std(corC,0.4,0.1),4.5+i*0.75,1.85,-6.2);
  cyl(0.16,0.16,0.62,std(corC,0.4,0.1),4.5+i*0.75,1.05,-6.2);});
 desk(3.8,1.6,0);sofa(0,4.8,Math.PI);itensTotens(6.0);
 walker(-6,5.8,6,5.8,0.4);}
function cenaPiscineiro(){
 room(20,15);W=20;D=15;screenWall(0,-7.05,0);
 /* piscina interna com agua animada, escada e raias */
 box(11.5,0.5,6.6,MAT.white,0,0.25,-1.2);
 var agua=plane(10.8,5.9,std(0x0e7490,0.15,0.1,{transparent:true,opacity:0.88}),0,0.52,-1.2);
 agua.rotation.x=-Math.PI/2;
 animados.push(function(t){agua.position.y=0.52+Math.sin(t*2.2)*0.015;});
 [-1.8,0,1.8].forEach(function(z){box(10.8,0.03,0.12,neon(0xe0f2fe,0.8),0,0.55,-1.2+z);});
 [-0.35,0.35].forEach(function(dx){
  var esc=cyl(0.035,0.035,1.3,MAT.chrome,5.2+dx,0.85,-3.6);});
 box(0.9,0.06,0.35,MAT.chrome,5.2,0.55,-3.6);box(0.9,0.06,0.35,MAT.chrome,5.2,0.95,-3.6);
 var nad=person(-2.5,-1.2,Math.PI/2,0x0e7490);nad.position.y=-0.55;
 animados.push(function(t){nad.position.x=-2.5+Math.sin(t*0.45)*3.4;
  nad.rotation.y=Math.cos(t*0.45)>0?Math.PI/2:-Math.PI/2;});
 person(6.6,-1.2,-Math.PI/2,0x164e63);
 sofa(-5.2,4.9,Math.PI);sofa(5.2,4.9,Math.PI);itensTotens(6.3);
 walker(-8,6.4,8,6.4,0.3);}
function cenaTerapia(){
 room(18,14);screenWall(0,-6.55,0);
 camaSaude(-4.6,-2.8,0);camaSaude(0,-2.8,0);camaSaude(4.6,-2.8,0);
 [-4.6,0,4.6].forEach(function(x,i){
  var vela=cyl(0.07,0.09,0.34,MAT.cream,x+0.75,0.55,-3.6);
  var chama=new THREE.Mesh(new THREE.SphereGeometry(0.07,10,8),neon(0xfbbf24));
  chama.position.set(x+0.75,0.82,-3.6);scene.add(chama);
  animados.push(function(t){chama.scale.setScalar(1+Math.sin(t*7+i*2)*0.22);});});
 sofa(-4.6,3.6,Math.PI);sofa(4.6,3.6,Math.PI);itensTotens(6.0);
 walker(-6,5.8,6,5.8,0.45);}
function cenaMassoterapia(){
 room(18,14);screenWall(0,-6.55,0);
 camaSaude(-4.6,-2.6,0);camaSaude(0,-2.6,0);camaSaude(4.6,-2.6,0);
 person(-3.7,-2.6,-Math.PI/2,0x5b21b6);person(0.9,-2.6,-Math.PI/2,0x5b21b6);
 desk(-5.6,2.4,0);sofa(4.8,3.8,Math.PI);itensTotens(6.0);
 walker(-6,5.8,6,5.8,0.3);}
function cenaFisioterapia(){
 room(20,15);W=20;D=15;
 sign([{t:"FISIOTERAPIA",s:84,b:1},{t:"SAUDE - K-ALMA",s:46,c:"#7dd3fc"}],7.4,1.8,0,3.35,-7.05,0);
 [-0.35,0.35].forEach(function(dx){var b=cyl(0.035,0.035,4.2,MAT.chrome,dx-3.4,0.95,-2.4);b.rotation.x=Math.PI/2;
  box(0.06,0.95,0.06,MAT.chrome,dx-3.4,0.48,-4.3);box(0.06,0.95,0.06,MAT.chrome,dx-3.4,0.48,-0.5);});
 var pac=person(-3.4,-2.4,0,0x164e63);
 animados.push(function(t){pac.position.z=-2.4+Math.sin(t*0.5)*1.3;});
 camaSaude(2.6,-2.6,0);camaSaude(5.8,-2.6,0);
 [-2.4,0,2.4].forEach(function(x){box(0.75,0.05,2.0,MAT.cor,x,0.04,3.4);});
 person(0,3.4,0,0x164e63);sofa(-6.4,5.0,Math.PI);itensTotens(6.3);
 walker(-8,6.4,8,6.4,0.35);}
function cenaDentista(){
 room(18,14);
 sign([{t:"DENTISTA",s:84,b:1},{t:"SAUDE - K-ALMA",s:46,c:"#7dd3fc"}],7.4,1.8,0,3.35,-6.55,0);
 [-4.4,1.8].forEach(function(x){
  var dc=new THREE.Group();dc.position.set(x,0,-2.8);scene.add(dc);
  box(0.85,0.2,1.6,MAT.carpet,0,0.75,0,dc);
  var enc=box(0.85,1.2,0.18,MAT.carpet,0,1.18,-0.9,dc);enc.rotation.x=0.5;
  box(0.65,0.65,0.85,MAT.black,0,0.35,0,dc);
  box(0.08,1.95,0.08,MAT.chrome,0.9,0.98,-0.6,dc);
  var foco=cyl(0.3,0.38,0.24,neon(0xe0f2fe),0.55,2.0,-0.35,dc);foco.rotation.z=0.6;
  box(0.7,0.08,0.5,MAT.white,-0.85,1.0,-0.4,dc);
  person(x+1.15,-2.2,-Math.PI/2,0xe8eef7);});
 desk(6.2,1.8,-Math.PI/2);sofa(-4.6,4.2,Math.PI);sofa(4.6,4.2,Math.PI);
 itensTotens(6.0);walker(-6,5.8,6,5.8,0.3);}
function cadeirasEspelho(xs,z){
 xs.forEach(function(x){
  box(1.2,2.05,0.1,MAT.black,x,1.78,z-1.25);
  plane(1.0,1.85,std(0x9fd8f5,0.08,0.9),x,1.78,z-1.19);
  box(1.2,0.07,0.07,MAT.neon,x,2.86,z-1.2);
  box(1.2,0.07,0.45,MAT.desk,x,0.92,z-1.05);
  chair(x,z,Math.PI);person(x,z-0.05,Math.PI,0x3b0764);
  person(x+0.75,z+0.35,-Math.PI/2,0x111827);});}
function cenaCabeleireiro(){
 room(18,14);screenWall(0,-6.55,0);
 cadeirasEspelho([-5.6,-2.8,0,2.8],-4.6);
 [-5.6,5.6].forEach(function(x){camaSaude(x,1.6,Math.PI/2);});
 sofa(-4.6,4.8,Math.PI);sofa(4.6,4.8,Math.PI);itensTotens(6.1);
 walker(-6,5.9,6,5.9,0.4);}
function cenaBarbearia(){
 room(18,14);screenWall(0,-6.55,0);
 cadeirasEspelho([-4.2,0,4.2],-4.6);
 /* poste de barbeiro girando */
 var poste=new THREE.Group();poste.position.set(7.6,0,-1.5);scene.add(poste);
 cyl(0.3,0.36,0.25,MAT.black,0,0.13,0,poste);
 var tubo=cyl(0.24,0.24,1.5,MAT.white,0,1.05,0,poste,18);
 for(var i=0;i<6;i++){var faixa=box(0.52,0.16,0.52,i%2?neon(0x38bdf8):neon(0xf43f5e),0,0.45+i*0.24,0,poste);
  faixa.rotation.y=i*0.5;}
 cyl(0.3,0.24,0.25,MAT.chrome,0,1.92,0,poste);
 animados.push(function(t){poste.rotation.y=t*1.6;});
 sofa(-4.6,3.8,Math.PI);sofa(3.6,3.8,Math.PI);itensTotens(6.0);
 walker(-6,5.8,6,5.8,0.35);}
function cenaManicure(){
 room(18,14);screenWall(0,-6.55,0);
 [-5.4,-1.8,1.8,5.4].forEach(function(x,i){
  box(1.7,0.08,0.9,MAT.white,x,0.78,-3.4);box(1.45,0.72,0.7,MAT.black,x,0.37,-3.4);
  chair(x,-2.45,Math.PI);chair(x,-4.35,0);
  person(x,-2.45,Math.PI,0x831843);person(x,-4.35,0,0x111827);
  [0xf43f5e,0xe879f9,0xfbbf24,0x38bdf8].forEach(function(corC,k){
   cyl(0.06,0.06,0.18,std(corC,0.3,0.1),x-0.55+k*0.36,0.92,-3.65);});});
 [-3.6,3.6].forEach(function(x){ /* pedicure: poltrona + bacia */
  sofa(x,1.8,Math.PI);cyl(0.42,0.34,0.3,MAT.chrome,x,0.15,3.1);});
 sofa(0,5.0,Math.PI);itensTotens(6.2);
 walker(-6,6.0,6,6.0,0.3);}
function cenaEstetica(){
 room(18,14);screenWall(0,-6.55,0);
 camaSaude(-4.8,-2.8,0);camaSaude(0,-2.8,0);camaSaude(4.8,-2.8,0);
 [-4.8,0,4.8].forEach(function(x){
  box(0.08,1.7,0.08,MAT.chrome,x+0.95,0.85,-3.5);
  var lupa=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.05,10,28),MAT.neon);
  lupa.position.set(x+0.7,1.75,-3.3);lupa.rotation.x=0.7;scene.add(lupa);
  person(x+1.0,-2.4,-Math.PI/2,0xe8eef7);});
 desk(-5.6,2.4,0);sofa(4.8,3.8,Math.PI);itensTotens(6.0);
 walker(-6,5.8,6,5.8,0.4);}
var CENAS={terreo:cenaTerreo,recepcao:cenaRecepcao,central:cenaSala,atendimento:cenaSala,
 agencia:cenaAgencia,cursos:cenaCursos,aula:cenaCursos,bancada:cenaBancada,
 consultoria:cenaConsultoria,parcerias:cenaConsultoria,eletricista:cenaEletricista,
 limpeza:cenaLimpeza,piscineiro:cenaPiscineiro,terapia:cenaTerapia,
 massoterapia:cenaMassoterapia,fisioterapia:cenaFisioterapia,dentista:cenaDentista,
 cabeleireiro:cenaCabeleireiro,barbearia:cenaBarbearia,manicure:cenaManicure,
 estetica:cenaEstetica,
 espera:cenaEspera,sala:cenaSala,servicos:cenaSala,tecnologia:cenaTecnologia,
 academia:cenaAcademia,avaliacao:cenaAvaliacao,financas:cenaFinancas,negocios:cenaFinancas,
 saude:cenaSaude,beleza:cenaBeleza,alma:cenaAlma,morada:cenaMorada,descanso:cenaMorada,
 heliponto:cenaHeliponto,garagem:cenaGaragem,laboratorio:cenaLaboratorio,ia:cenaIA,
 mesa:cenaIA,subias:cenaSubIAs};
if(tipo==="recepcao"&&C.andar)cenaRecepcaoAndar();else (CENAS[tipo]||cenaSala)();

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
var clock=new THREE.Clock(),elapsed=0,frames=0,fpsT=0;
function animate(){
 requestAnimationFrame(animate);
 if(document.hidden)return;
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
  if(fps<28&&DPR>0.75){DPR=Math.max(0.75,DPR-0.25);renderer.setPixelRatio(DPR);resize();}}
}
animate();
})();
