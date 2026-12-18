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
 room(20,15);A.W=20;A.D=15;screenWall(0,-7.05,0);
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
 room(20,15);A.W=20;A.D=15;screenWall(0,-7.05,0);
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
A.registrar(["espera"],cenaEspera);
A.registrar(["tecnologia"],cenaTecnologia);
A.registrar(["financas", "negocios"],cenaFinancas);
A.registrar(["agencia"],cenaAgencia);
A.registrar(["cursos", "aula"],cenaCursos);
A.registrar(["bancada"],cenaBancada);
A.registrar(["consultoria", "parcerias"],cenaConsultoria);
A.registrar(["eletricista"],cenaEletricista);
A.registrar(["limpeza"],cenaLimpeza);
A.registrar(["piscineiro"],cenaPiscineiro);
})();
