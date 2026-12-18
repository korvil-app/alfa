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
A.registrar(["ia", "mesa"],cenaIA);
A.registrar(["subias"],cenaSubIAs);
})();
