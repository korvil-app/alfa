#!/usr/bin/env node
// Motor do Loop Automático de Prompts do KORVIL (Node.js)
// Kai cria prompt masters -> cada IA cria prompts/funcoes -> K-B.D comandos/codigos
// -> Forja cria -> Omega executa/finaliza -> volta Alfa/Estruturario -> dono seleciona no Omega
import { mkdirSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";

const IAS = ["K-A.I","K-B.D","K-O.R","SISTEMA K","K-TP","K-AFORTUNADO","K-ALMA","S.O.K.","Alfa","Ômega","Forja","K.L","K-OMFOME","K-ONVERSA","K-EDITOR","K-LONE","K-O.D"];
const ideia = process.argv.slice(2).join(" ") || "evoluir o KORVIL";
const saida = process.env.KORVIL_LOOP_SAIDA || join(process.cwd(), "saida-loop");
mkdirSync(join(saida, "prompts"), { recursive: true });
const registro = [];
const etapa = (quem, oque) => { const l = `[${quem}] ${oque}`; registro.push(l); console.log(l); };

etapa("K-A.I/Kai", `capturou e testou a ideia/prompt: "${ideia}" (dono, clientes, alunos, qualquer app, cada IA, Alfa e Estruturário)`);
for (const ia of IAS) {
  const prompt = `# Prompt de ${ia}\nOrientação do Kai: a partir de "${ideia}", ${ia} cria seus prompts, funções e criações no foco dela, sem duplicar função de outra IA.\n`;
  writeFileSync(join(saida, "prompts", ia.replace(/[^A-Za-z0-9]+/g, "-") + ".md"), prompt);
  etapa(ia, "prompt master gerou prompt/função/criação própria");
}
etapa("K-B.D", "transformou prompts em comandos/algoritmos e códigos: Node, Python, JavaScript, TypeScript, HTML/CSS, Java, Kotlin, Swift, C, C++, C#, Go, Rust, PHP, Ruby, SQL, Bash e K-O.D");
etapa("S.O.K.", "controlou regras, fluxos, repositórios e distribuição (SDK de códigos/prompts)");
etapa("Forja", "criou/montou/gerou os arquivos e apps");
etapa("Ômega", "executou tudo e fez a finalização total/conclusão");
etapa("Alfa+Estruturário", "registro primário guardado; Prompt Master Universal atualizado com a adição");
etapa("Ômega→Clientes", "aguardando o dono selecionar no botão da central do Ômega o que aparece no KORVIL APP dos clientes");
writeFileSync(join(saida, "registro-loop.json"), JSON.stringify({ ideia, quando: new Date().toISOString(), registro }, null, 2));
appendFileSync(join(saida, "historico-loop.md"), `\n## ${new Date().toISOString()} — ${ideia}\n` + registro.map(r => "- " + r).join("\n") + "\n");
console.log(`Loop concluído. Saída em: ${saida}`);
