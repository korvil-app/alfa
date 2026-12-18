/* Cenas de animacao KORVIL (dona dos codigos de animacao: K-EDITOR;
   por enquanto moram so no repo do Alfa, mapa-k/torre-k/animacao/).
   Arquivo leve: so as cenas deste grupo; o motor e o nucleo.js. */
(function(){
"use strict";
var A=window.__KORVIL_ANIM;if(!A)return;
var C=A.C,nome=A.nome,sub=A.sub,corCss=A.corCss,tipo=A.tipo,itens=A.itens,scene=A.scene,
 COR=A.COR,MAT=A.MAT,animados=A.animados,std=A.std,neon=A.neon,box=A.box,cyl=A.cyl,
 plane=A.plane,sign=A.sign,person=A.person,walker=A.walker,chair=A.chair,desk=A.desk,
 sofa=A.sofa,counter=A.counter,screenWall=A.screenWall,plant=A.plant,totem=A.totem,
 holoTable=A.holoTable,kombi=A.kombi,room=A.room,itensTotens=A.itensTotens,H=A.H;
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
 A.W=36;A.D=36;A.camDist=30;A.camPhi=0.95;
 var f=plane(36,36,MAT.floor,0,0,0);f.rotation.x=-Math.PI/2;
 [[9.25,9.25],[-9.25,9.25],[9.25,-9.25],[-9.25,-9.25]].forEach(function(p){
  var q=plane(13.5,13.5,MAT.carpet,p[0],0.012,p[1]);q.rotation.x=-Math.PI/2;});
 [[0.16,36,0,0],[36,0.16,0,0]].forEach(function(s){
  var st=plane(s[0],s[1],MAT.neonSoft,s[2],0.03,s[3]);st.rotation.x=-Math.PI/2;});
 var ring=new THREE.Mesh(new THREE.RingGeometry(3.1,3.35,48),MAT.neon);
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
 A.W=36;A.D=36;A.camDist=30;A.camPhi=0.95;
 var f=plane(36,36,MAT.floor,0,0,0);f.rotation.x=-Math.PI/2;
 [[9.25,9.25],[-9.25,9.25],[9.25,-9.25],[-9.25,-9.25]].forEach(function(p){
  var q=plane(13.5,13.5,MAT.carpet,p[0],0.012,p[1]);q.rotation.x=-Math.PI/2;});
 [[0.16,36,0,0],[36,0.16,0,0]].forEach(function(s){
  var st=plane(s[0],s[1],MAT.neonSoft,s[2],0.03,s[3]);st.rotation.x=-Math.PI/2;});
 var ring=new THREE.Mesh(new THREE.RingGeometry(3.1,3.35,48),MAT.neon);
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
A.registrar(["recepcao"],cenaRecepcao);
A.registrar(["terreo"],cenaTerreo);
A.registrar(["recepcaoAndar"],cenaRecepcaoAndar);
})();
