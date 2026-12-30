import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="registro-versoes",categoria="fonte",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:fonte:registro-versoes",[]);h.push(registro);salvar("alfa:fonte:registro-versoes",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"registro versoes: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:fonte:registro-versoes",[])}
