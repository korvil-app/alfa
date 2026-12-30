import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="registrar-exemplo",categoria="aprendizado",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:aprendizado:registrar-exemplo",[]);h.push(registro);salvar("alfa:aprendizado:registrar-exemplo",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"registrar exemplo: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:aprendizado:registrar-exemplo",[])}
