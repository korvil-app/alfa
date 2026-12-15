'use strict';
// ALFA: memoria e guarda. Nunca apagar: correcao vira nova versao.
var IAS=['kai','konversa','kor','keditor','kbd','alfa','sok','forja','omega','klone','sistemak','ktp','kafortunado','kalma','kloja','komfome'];
function hashIntegridade(texto){var h1=0xdeadbeef,h2=0x41c6ce57,s=String(texto);for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677);}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0');}
function criarCofre(){return{registros:[],evolucao:[]};}
function guardar(cofre,registro,agora){var titulo=String(registro.titulo||'').trim();if(!titulo)throw new Error('registro sem titulo');var anteriores=cofre.registros.filter(function(r){return r.titulo===titulo;});var r={id:cofre.registros.length+1,titulo:titulo,texto:String(registro.texto||''),ia:String(registro.ia||'alfa'),versao:anteriores.length+1,em:new Date(agora||Date.now()).toISOString()};r.hash=hashIntegridade(r.titulo+'|'+r.texto+'|'+r.versao);cofre.registros.push(r);return r;}
function buscar(cofre,termo){var t=String(termo||'').toLowerCase();return cofre.registros.filter(function(r){return !t||(r.titulo+' '+r.texto+' '+r.ia).toLowerCase().indexOf(t)>=0;});}
function versoes(cofre,titulo){return cofre.registros.filter(function(r){return r.titulo===titulo;}).sort(function(a,b){return a.versao-b.versao;});}
function registrarEvolucao(cofre,ia,nota,agora){if(IAS.indexOf(ia)<0)throw new Error('IA desconhecida: '+ia);var e={ia:ia,nota:String(nota||''),em:new Date(agora||Date.now()).toISOString()};e.hash=hashIntegridade(e.ia+'|'+e.nota+'|'+e.em);cofre.evolucao.push(e);return e;}
function exportar(cofre){return JSON.stringify({formato:'korvil-alfa-cofre-v1',registros:cofre.registros,evolucao:cofre.evolucao},null,2);}
function importar(texto){var d=JSON.parse(texto);if(d.formato!=='korvil-alfa-cofre-v1')throw new Error('formato de cofre nao reconhecido');var c=criarCofre();c.registros=d.registros||[];c.evolucao=d.evolucao||[];c.registros.forEach(function(r){if(r.hash!==hashIntegridade(r.titulo+'|'+r.texto+'|'+r.versao))throw new Error('hash de integridade nao confere: '+r.titulo+' v'+r.versao);});return c;}
var api={IAS:IAS,hashIntegridade:hashIntegridade,criarCofre:criarCofre,guardar:guardar,buscar:buscar,versoes:versoes,registrarEvolucao:registrarEvolucao,exportar:exportar,importar:importar};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof window!=='undefined')window.ALFA=api;
