# cerebro — alfa (v2 frente1, offline principal)

Base de codigo aberto: Transformers.js (Hugging Face, Apache-2.0) e WebLLM (MLC, Apache-2.0). Credito/licenca em `CREDITOS-E-LICENCAS.md`; biblioteca nao copiada.

## Executa offline agora (sem internet, sem API)
responder extrativo sobre documentos dados, resumo extrativo e classificacao por palavras — sem modelo, sem API.

## O que exige download/internet/modelo
Biblioteca: download do CDN na 1a vez (internet). Modelo: pesos baixados do Hugging Face na 1a vez, tamanho conforme o modelo escolhido (de dezenas de MB a GBs); WebLLM exige ainda WebGPU e modelo de GBs. Depois, cache do navegador. Sem esse download NAO ha geracao por modelo — so o offline abaixo.

## Testar de verdade
- Terminal nesta pasta: `node teste-offline.mjs` (sai 0 = passou).
- Navegador: servir a pasta (`python3 -m http.server`) e abrir `index.html`; botao offline nao usa internet. Modulo JS nao abre direito por `file://` em todo navegador.

API externa, se um dia entrar, so agrega por cima — o principal e este offline. Nenhuma chave/segredo neste pacote.
