# Cérebro do ALFA — cabeça, dono único

K- alfa konector genesis sok kai kbd kor konversa kod K-

O ALFA é a cabeça e o dono único de cérebro, memória, mentalidade e master
prompts. Nenhuma outra IA separa cabeça/memória: todas consultam e aprendem
com o ALFA pelo konector, interligadas, formando um só KORVIL.

## O que já existe aqui (original, nada apagado nem movido)

- `cabeca/cabeca.js` — função principal da cabeça.
- `prompt-master/PROMPT-MASTER-UNIVERSAL.md` — master prompt universal.
- `prompt-master/prompts-masters/<nome-exato>.md` — master prompt de cada IA.
- `corpo/alfa/cerebro/ponte.md` — ponte do cérebro no Corpo Universal.
- `cabeca/memoria-kai-brain.json` — cópia verificada da memória antiga de
  `kai/brain/memoria.json` (original continua no repo kai, sem apagar).

## Memória viva funcionando

- Online: a memória fica cifrada dentro do cofre no Cloudflare
  (`__memoria_alfa`), lida e escrita pelo Worker `korvil-konector` só com o
  código de acesso: `POST /memoria {codigo, acao: ler|guardar|aprender, ia, texto}`.
- Ao conversar, qualquer IA recebe a mentalidade + memória relevante do
  ALFA na instrução e, depois de responder, aprende de volta no ALFA.
- Menu IAs API (`kod/konector/menu-ias-api.js`): botão **Cérebro ALFA** lê e
  guarda memória; offline, lê a cópia guardada no aparelho e enfileira o
  aprendizado para sincronizar sozinho quando voltar online, sem gastar token.
- Baixar arquivo completo e copiar todo o código ficam visíveis no menu.
