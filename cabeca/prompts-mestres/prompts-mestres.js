// Prompts mestres do alfa renovam sozinhos com IA/funcao nova.
export function renovarPrompts(ias) {
  return ias.map((ia) => ({ ia, promptMestre: `K- ${ia} konector alfa K-`, renovado: true }));
}
