import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="escolher-modelo-aparelho",categoria="cerebro",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:cerebro:escolher-modelo-aparelho",[]);h.push(registro);salvar("alfa:cerebro:escolher-modelo-aparelho",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"escolher modelo aparelho: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:cerebro:escolher-modelo-aparelho",[])}
