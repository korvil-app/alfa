// Base de biblioteca em todos os repositorios; dentro de cada biblioteca varias
// outras, em camadas igual ao konector: conectores mestres, conexoes, pontes, ancoras.
export function camadasBiblioteca(repos) {
  const n = repos.length;
  return { repos: n, mestres: n * n, conexoes: n ** 3, pontes: n ** 4, ancoras: n ** 5,
    regra: "maximo extenso por dentro, compactado por fora, reconhecimento automatico de repo/arquivo/IA novo" };
}
export function abrirBiblioteca(repo) { return { repo, dentro: "bibliotecas de todos os repositorios", duplicar: false }; }
