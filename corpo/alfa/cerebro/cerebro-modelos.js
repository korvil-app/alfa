// cerebro-modelos.js — cabeca do alfa: cerebro, memoria e mentalidade
// Dono unico: alfa (corpo/alfa/cerebro). Nenhuma outra IA guarda cerebro,
// memoria ou mentalidade; as outras so chamam pelo konector.
// Modelos gratis do Cloudflare Workers AI (cota 10.000 Neurons/dia da conta
// inteira, renova 21:00 de Brasilia; pago/third-party bloqueado).
// Cota acabou: reserva "uniao" = APIs ja guardadas no cofre (Gemini/
// OpenRouter/Groq) pelo Worker korvil-konector, sem chave neste arquivo.
// Comando: K- alfa konector memoria K-  |  rota do Worker: POST /memoria
export const ALFA_CABECA = {
  dono: "alfa",
  cerebro:     ["@cf/google/gemma-4-26b-a4b-it", "@cf/openai/gpt-oss-120b"],
  mentalidade: ["@cf/openai/gpt-oss-20b", "@cf/zai-org/glm-4.7-flash"],
  memoria:     ["@cf/baai/bge-m3"],
  reserva: "uniao",
  rota: "/memoria",
};
export function modeloDaCabeca(parte) {
  return ALFA_CABECA[parte] || null;
}
