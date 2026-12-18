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
 A.W=36;A.D=36;A.camDist=34;A.camPhi=0.8;
 var deck=box(36,0.35,36,MAT.black,0,-0.18,0);
 var anel=new THREE.Mesh(new THREE.RingGeometry(6.4,7.0,48),neon(0xfacc15));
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
 A.W=36;A.D=24;A.camDist=28;A.camPhi=0.95;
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
 room(20,15);A.W=20;A.D=15;screenWall(0,-7.05,0);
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
A.registrar(["morada", "descanso"],cenaMorada);
A.registrar(["heliponto"],cenaHeliponto);
A.registrar(["garagem"],cenaGaragem);
A.registrar(["laboratorio"],cenaLaboratorio);
})();
