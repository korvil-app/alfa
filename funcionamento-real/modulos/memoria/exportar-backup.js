import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="exportar-backup",categoria="memoria",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:memoria:exportar-backup",[]);h.push(registro);salvar("alfa:memoria:exportar-backup",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"exportar backup: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:memoria:exportar-backup",[])}
