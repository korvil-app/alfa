/* Alfa em C — versao = anterior + 1 */
#include <stdio.h>
double gerarVersao(double a, double b) { return a + b; }
int main(void) { printf("Alfa: %.0f\n", gerarVersao(2, 3)); return 0; }
