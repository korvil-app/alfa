// Biblioteca Alfa — funções reais e comandos combinados, sem duplicar nicho.
export const IA = {
  "repo": "alfa",
  "nome": "Alfa",
  "nicho": "fonte de tudo",
  "funcoes": [
    "Estruturário — dicionário vivo",
    "Biblioteca universal do KORVIL",
    "Laboratório de ideias",
    "Backup e fonte de tudo",
    "Registro de cada criação",
    "Logotipos das IAs",
    "Mundo KORVIL",
    "Projetos e pastas",
    "Memória de longo prazo",
    "Recriar tudo a partir da fonte"
  ]
};
export function pedirPesquisa(assunto) { return { comando: "pesquisa-combinada", de: "alfa", nicho: "fonte de tudo", assunto }; }
export async function executar(comando, dados = {}, config = {}) {
  if (!config.endpoint) return { ok: false, motivo: "pronto para conectar: ligue o endpoint da IA/servidor", comando, dados };
  const r = await fetch(config.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ia: "alfa", comando, dados }) });
  return { ok: r.ok, status: r.status, resultado: r.ok ? await r.json() : null };
}
