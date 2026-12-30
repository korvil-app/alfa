import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="registrar-correcao",categoria="aprendizado",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:aprendizado:registrar-correcao",[]);h.push(registro);salvar("alfa:aprendizado:registrar-correcao",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"registrar correcao: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:aprendizado:registrar-correcao",[])}
