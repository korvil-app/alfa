import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="ativacao-automatica",categoria="cerebro",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:cerebro:ativacao-automatica",[]);h.push(registro);salvar("alfa:cerebro:ativacao-automatica",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"ativacao automatica: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:cerebro:ativacao-automatica",[])}
