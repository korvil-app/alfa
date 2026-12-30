import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="manifesto-licencas",categoria="fonte",dona="ALFA";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("alfa:fonte:manifesto-licencas",[]);h.push(registro);salvar("alfa:fonte:manifesto-licencas",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"manifesto licencas: "+(texto||"pronto"),registro}}
export function historico(){return ler("alfa:fonte:manifesto-licencas",[])}
