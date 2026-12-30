import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="restaurar",categoria="fonte",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:fonte:restaurar",[]);h.push(registro);salvar("alfa:fonte:restaurar",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"restaurar: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:fonte:restaurar",[])}
