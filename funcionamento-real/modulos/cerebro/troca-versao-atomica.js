import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="troca-versao-atomica",categoria="cerebro",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:cerebro:troca-versao-atomica",[]);h.push(registro);salvar("alfa:cerebro:troca-versao-atomica",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"troca versao atomica: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:cerebro:troca-versao-atomica",[])}
