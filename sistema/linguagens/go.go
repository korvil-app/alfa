// Alfa em Go — versao = anterior + 1
package main

import "fmt"

func gerarVersao(a, b float64) float64 { return a + b }
func main() { fmt.Println("Alfa:", gerarVersao(2, 3)) }
