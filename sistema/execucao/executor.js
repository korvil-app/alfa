// Executor do Alfa: transforma comando em ação no foco (fonte, laboratório e origem de tudo)
const TAREFAS = ["guardar criação", "ver origem", "fazer backup"];
async function executar(comando, dados = {}){
  if (!TAREFAS.includes(comando)) return {ok:false, motivo:'comando fora do foco; chamar a IA dona'};
  return {ok:true, comando, dados, quando:new Date().toISOString()};
}
if (typeof module !== 'undefined') module.exports = {executar, TAREFAS};
