// PESOS ALFA — binário em camadas em cascata, compactado, sem perder a lógica.
// Compacta 3 camadas (deflate). Leve: só carrega o que abrir. Não trava: arquivo pequeno.
const zlib=require('zlib');
function compactar(texto){let b=Buffer.from(texto,'utf8');const tamanhos=[b.length];let camadas=0;for(let i=0;i<3;i++){const n=zlib.deflateSync(b,{level:9});tamanhos.push(n.length);if(n.length>=b.length)break;b=n;camadas++}return{binario:b.toString('base64'),tamanhos,camadas}}
function abrir(binario,camadas){let b=Buffer.from(binario,'base64');for(let i=0;i<(camadas||1);i++)b=zlib.inflateSync(b);return b.toString('utf8')}
if(typeof module!=='undefined')module.exports={compactar,abrir};
