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
function cenaAcademia(){
 room(20,15);screenWall(0,-7.05,0);A.W=20;A.D=15;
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
A.registrar(["academia"],cenaAcademia);
A.registrar(["avaliacao"],cenaAvaliacao);
})();
