# ALFA — aprimoramentos clone v1

Origem: memória/contexto observados nas páginas oficiais em `fontes.json` (ChatGPT/OpenAI, Gemini/Google, Meta AI; Supabase como referência estruturada), recriados com código nosso, sem copiar código fechado, logo nem texto literal.

O que faz: cofre de memória com busca por texto, versões (nunca apagar: título repetido vira nova versão), registro de evolução das 16 IAs, exportar/importar JSON e hash de integridade conferido na importação. Persiste em `localStorage`. Emite `korvil:alfa:guardado` e `korvil:evolucao`.

Limites: guarda local neste navegador; sincronizar entre aparelhos exige servidor/conta conectados — pronto para conectar, avisando, sem fingir. Hash local detecta alteração, não é assinatura criptográfica. Pronúncia falada sem ponto/traço.
