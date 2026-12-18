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
function camaSaude(x,z,ry){
 var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);
 box(0.85,0.18,2.1,MAT.white,0,0.72,0,g);box(0.85,0.14,0.6,MAT.carpet,0,0.86,-0.72,g);
 box(0.7,0.65,1.8,MAT.black,0,0.35,0,g);return g;}
function cenaSaude(){
 room(20,15);A.W=20;A.D=15;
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
 room(20,15);A.W=20;A.D=15;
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
 room(20,15);A.W=20;A.D=15;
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
A.registrar(["saude"],cenaSaude);
A.registrar(["beleza"],cenaBeleza);
A.registrar(["alma"],cenaAlma);
A.registrar(["terapia"],cenaTerapia);
A.registrar(["massoterapia"],cenaMassoterapia);
A.registrar(["fisioterapia"],cenaFisioterapia);
A.registrar(["dentista"],cenaDentista);
A.registrar(["cabeleireiro"],cenaCabeleireiro);
A.registrar(["barbearia"],cenaBarbearia);
A.registrar(["manicure"],cenaManicure);
A.registrar(["estetica"],cenaEstetica);
})();
