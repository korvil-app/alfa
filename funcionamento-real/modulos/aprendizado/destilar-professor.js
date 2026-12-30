import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="destilar-professor",categoria="aprendizado",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:aprendizado:destilar-professor",[]);h.push(registro);salvar("alfa:aprendizado:destilar-professor",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"destilar professor: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:aprendizado:destilar-professor",[])}
