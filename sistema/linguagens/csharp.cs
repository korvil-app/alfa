// Alfa em C# — versao = anterior + 1
using System;
class Program {
  static double gerarVersao(double a, double b) => a + b;
  static void Main() => Console.WriteLine($"Alfa: {gerarVersao(2, 3)}");
}
