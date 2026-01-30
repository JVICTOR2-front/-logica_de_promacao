
let tempo = parseInt(lines.shift());
let velocidade = parseInt(lines.shift());

let litros = (tempo * velocidade) / 12;

console.log(litros.toFixed(3));