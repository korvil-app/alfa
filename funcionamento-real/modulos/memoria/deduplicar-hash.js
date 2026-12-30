import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="deduplicar-hash",categoria="memoria",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:memoria:deduplicar-hash",[]);h.push(registro);salvar("alfa:memoria:deduplicar-hash",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"deduplicar hash: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:memoria:deduplicar-hash",[])}
