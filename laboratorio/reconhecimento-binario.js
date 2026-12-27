// Konversa: reconhecimento padrao/binario da voz, gravando padroes automaticamente
window.ReconhecimentoBinario={padroes:{},
 registrar(texto){const bin=[...new TextEncoder().encode(texto)].map(b=>b.toString(2).padStart(8,'0')).join(' ');
  texto.toLowerCase().split(/\s+/).forEach(p=>{this.padroes[p]=(this.padroes[p]||0)+1});return bin}};
