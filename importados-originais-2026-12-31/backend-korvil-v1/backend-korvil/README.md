# Backend KORVIL

Dono: **S.O.K.** (automações e conectores), rodando na nuvem ou no PC/notebook com a **Forja**.
É ele que guarda a chave da API escondida e responde para todas as bibliotecas das IAs.

## Como funciona

```text
Biblioteca da IA → Backend KORVIL → Secret com a chave → API da IA → resposta
```

Rotas: `GET /saude`, `POST /api/chat`, `POST /api/comando`, `POST /api/pesquisar`.

## Opção 1 — nuvem grátis (Cloudflare Worker)

1. Crie um Worker e cole o `worker.js`.
2. Em Settings → Variables and Secrets, crie o Secret `IA_API_KEY` com a sua chave.
3. Opcional: `IA_API_URL` e `IA_MODELO` se usar outra API compatível.
4. Pegue o endereço do Worker e coloque em `BACKEND_KORVIL` no `cliente.js` das bibliotecas.

## Opção 2 — seu PC/notebook com a Forja

```bash
IA_API_KEY=sua-chave node server.js
```

A chave fica só no seu aparelho, em variável de ambiente ou `.env` local nunca postado.

## Opção 3 — GitHub Secrets + Actions (tarefa automática)

No repositório `sok`: Settings → Secrets and variables → Actions → New repository secret,
nome `KORVIL_IA_API_KEY`. O workflow `.github/workflows/korvil-tarefa-ia.yml` usa esse
Secret para tarefa agendada/manual e salva o resultado em `backend-korvil/resultado-tarefa.json`.
Secret do GitHub **não** responde chat ao vivo na página; para isso use a opção 1 ou 2.

## Segurança

- Nunca coloque a chave em `index.html`, `funcoes.js` ou qualquer arquivo de repositório público.
- Nunca mande a chave no chat.
- O backend limita chamadas por minuto e tamanho da mensagem para não gastar sua API à toa.
