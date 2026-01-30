var input = require('fs').readFileSync('/dev/stdin', 'utf-8');
var lines = input.split('\n');


let X = parseInt(lines.shift());   // Distância total em Km
let Y = parseFloat(lines.shift()); // Combustível gasto em Litros
let consumoMedio = X / Y;
console.log(consumoMedio.toFixed(3) + " km/l");







