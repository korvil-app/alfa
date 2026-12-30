import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="indexar-arquivos",categoria="memoria",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:memoria:indexar-arquivos",[]);h.push(registro);salvar("alfa:memoria:indexar-arquivos",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"indexar arquivos: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:memoria:indexar-arquivos",[])}
