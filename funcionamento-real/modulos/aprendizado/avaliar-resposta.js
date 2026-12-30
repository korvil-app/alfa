import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="avaliar-resposta",categoria="aprendizado",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:aprendizado:avaliar-resposta",[]);h.push(registro);salvar("alfa:aprendizado:avaliar-resposta",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"avaliar resposta: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:aprendizado:avaliar-resposta",[])}
