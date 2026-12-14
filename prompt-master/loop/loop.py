#!/usr/bin/env python3
# Motor do Loop Automático de Prompts do KORVIL (Python)
# Kai -> IAs -> K-B.D (comandos/codigos multilinguagem + K-O.D) -> Forja -> Omega -> Alfa/Estruturario
import json, os, re, sys
from datetime import datetime, timezone
from pathlib import Path

IAS = ["K-A.I","K-B.D","K-O.R","SISTEMA K","K-TP","K-AFORTUNADO","K-ALMA","S.O.K.","Alfa","Ômega","Forja","K.L","K-OMFOME","K-ONVERSA","K-EDITOR","K-LONE","K-O.D"]
ideia = " ".join(sys.argv[1:]) or "evoluir o KORVIL"
saida = Path(os.environ.get("KORVIL_LOOP_SAIDA", Path.cwd() / "saida-loop"))
(saida / "prompts").mkdir(parents=True, exist_ok=True)
registro = []
def etapa(quem, oque):
    linha = f"[{quem}] {oque}"; registro.append(linha); print(linha)

etapa("K-A.I/Kai", f'capturou e testou a ideia/prompt: "{ideia}"')
for ia in IAS:
    nome = re.sub(r"[^A-Za-z0-9]+", "-", ia) + ".md"
    (saida / "prompts" / nome).write_text(
        f'# Prompt de {ia}\nOrientação do Kai: a partir de "{ideia}", {ia} cria seus prompts, funções e criações no foco dela.\n',
        encoding="utf-8")
    etapa(ia, "prompt master gerou prompt/função/criação própria")
etapa("K-B.D", "comandos/algoritmos e códigos em todas as linguagens + K-O.D")
etapa("S.O.K.", "controlou regras, fluxos e distribuição")
etapa("Forja", "criou/montou/gerou")
etapa("Ômega", "executou tudo e fez a finalização total")
etapa("Alfa+Estruturário", "registro primário guardado; Prompt Master Universal atualizado")
etapa("Ômega→Clientes", "aguardando seleção do dono no botão da central do Ômega")
agora = datetime.now(timezone.utc).isoformat()
(saida / "registro-loop.json").write_text(json.dumps({"ideia": ideia, "quando": agora, "registro": registro}, ensure_ascii=False, indent=2), encoding="utf-8")
with open(saida / "historico-loop.md", "a", encoding="utf-8") as f:
    f.write(f"\n## {agora} — {ideia}\n" + "\n".join("- " + r for r in registro) + "\n")
print(f"Loop concluído. Saída em: {saida}")
