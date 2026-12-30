import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="origem-arquivo",categoria="fonte",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:fonte:origem-arquivo",[]);h.push(registro);salvar("alfa:fonte:origem-arquivo",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"origem arquivo: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:fonte:origem-arquivo",[])}
