// Memoria = arquivos/codigos/conteudos de todos os repositorios, organizados
// em linguagem e entendimento, sem duplicar conteudo. Original fica no repo dono;
// aqui so nome exato, caminho, assunto e resumo util.
export const ASSUNTOS = ["preferencias","objetivos","prioridades","funcoes","acoes","regras","lembretes","feito"];
export function resumir(assunto, texto) {
  if (!ASSUNTOS.includes(assunto)) assunto = "feito";
  return { assunto, resumo: String(texto).slice(0, 500), quando: new Date().toISOString() };
}
export function organizarArquivo(repo, caminho, descricao) {
  return { repo, caminho, descricao, ponte: "konector", duplicar: false };
}
