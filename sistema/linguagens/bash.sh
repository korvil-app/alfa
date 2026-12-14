#!/usr/bin/env bash
# Alfa em Bash — versao = anterior + 1
gerarversao() { echo $(( $1 + $2 )); }
echo "Alfa: $(gerarversao 2 3)"
